"""Servidor local do String Hero (so neste PC).
Uso: python servidor.py [--sem-abrir] [--porta 7780] [--dados pasta com musicas/ e capas/]   As duas ultimas servem para testar outra copia do jogo."""
import json, socket, subprocess, sys, threading, webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse
RAIZ = Path(__file__).parent.resolve()
opcao = lambda nome, padrao: sys.argv[sys.argv.index(nome) + 1] if nome in sys.argv else padrao
PORTA, DADOS = int(opcao("--porta", 7780)), Path(opcao("--dados", RAIZ)).resolve()
TIPOS = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".woff2": "font/woff2", ".json": "application/json", ".mp3": "audio/mpeg", ".jpg": "image/jpeg"}
# de onde cada pasta sai e o que pode sair dela; o que nao esta aqui da 404
ABERTAS = {"musicas": (DADOS / "musicas", {".json", ".mp3"}), "capas": (DADOS / "capas", {".jpg"}), "": (RAIZ / "app", {".html", ".js", ".css", ".woff2"})}

lidos = {}
def resumo(arq):
    """O que a lista precisa de cada parte da musica. So le o arquivo de novo se ele mudou"""
    s = arq.stat(); marca = (s.st_mtime_ns, s.st_size)
    if lidos.get(arq, (None,))[0] != marca:
        d = json.loads(arq.read_text(encoding="utf-8"))
        lidos[arq] = marca, d if arq.name == "musica.json" else {"nome": d["nome"], "parte": {"id": arq.stem, "inst": d["inst"], "faixa": d.get("faixa", ""), "notas": len(d["notas"])}}
    return lidos[arq][1]

def biblioteca():
    saida = []; discos = json.loads((RAIZ / "musicas.json").read_text(encoding="utf-8")); (DADOS / "musicas").mkdir(exist_ok=True)   # instalacao nova ainda nao tem a pasta
    for p in sorted((DADOS / "musicas").iterdir()):
        l = [resumo(a) for a in sorted(p.glob("bass*.json")) + sorted(p.glob("guitar*.json"))]
        if l: saida.append({"pasta": p.name, "nome": l[-1]["nome"], "partes": [x["parte"] for x in l], "info": {**(resumo(p / "musica.json") if (p / "musica.json").exists() else {}), "album": discos.get(p.name, {}).get("album", "")}})
    return saida

volta = None   # o retorno.py que esta aberto, se houver
class Pedido(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"; disable_nagle_algorithm = True   # a mesma conexao serve varios arquivos
    def do_GET(self):
        rota = unquote(urlparse(self.path).path).lstrip("/")
        if rota == "api/musicas": return self.enviar(json.dumps(biblioteca()).encode(), ".json")
        if rota == "api/retorno": return self.retorno()
        topo, _, resto = rota.partition("/"); topo, resto = (topo, resto) if topo in ABERTAS and resto else ("", rota or "index.html")
        pasta, tipos = ABERTAS[topo]; arq = (pasta / resto).resolve()
        if not arq.is_relative_to(pasta) or arq.suffix not in tipos or not arq.is_file(): return self.send_error(404)
        s = arq.stat(); marca = f'"{s.st_mtime_ns:x}-{s.st_size:x}"'
        if self.headers.get("If-None-Match") == marca:   # o navegador ja tem este arquivo igual
            self.send_response(304); self.send_header("ETag", marca); return self.end_headers()
        self.enviar(arq.read_bytes(), arq.suffix, marca)
    def perguntas(self): return {k: v[0] for k, v in parse_qs(urlparse(self.path).query).items()}
    def de_fora(self): return self.headers.get("Sec-Fetch-Site", "same-origin") != "same-origin"   # so a pagina do jogo mexe no som
    def retorno(self):
        """O som do instrumento toca enquanto a pagina mantiver este pedido aberto: fechou a pagina, parou"""
        global volta
        if self.de_fora(): return self.send_error(403)
        q = self.perguntas()
        if volta: volta.stdin.close()   # ele termina sozinho quando a entrada fecha
        p = volta = subprocess.Popen([sys.executable, str(RAIZ / "retorno.py"), q.get("entrada", ""), q.get("saida", ""), str(float(q.get("vol", 1)))], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0) | getattr(subprocess, "HIGH_PRIORITY_CLASS", 0))
        self.close_connection = True
        try:
            self.send_response(200); self.send_header("Content-Type", "application/x-ndjson"); self.send_header("Cache-Control", "no-store"); self.send_header("Connection", "close"); self.end_headers()
            for l in p.stdout: self.wfile.write(l)
        except OSError: pass
        finally: p.stdin.close(); p.kill()
    def do_POST(self):
        if urlparse(self.path).path != "/api/retorno" or self.de_fora(): return self.send_error(404)
        try: volta.stdin.write(f"{float(self.perguntas()['vol'])}\n".encode()); volta.stdin.flush()
        except (AttributeError, KeyError, OSError, ValueError): pass   # nao ha retorno aberto
        self.enviar(b"{}", ".json")
    def enviar(self, corpo, tipo, marca=None):
        self.send_response(200); self.send_header("Content-Type", TIPOS[tipo]); self.send_header("Content-Length", str(len(corpo))); self.send_header("Cache-Control", "no-cache")
        if marca: self.send_header("ETag", marca)
        self.end_headers(); self.wfile.write(corpo)
    def log_message(self, *a): pass

class Servidor(ThreadingHTTPServer):
    request_queue_size = 128  # o padrao (5) recusava parte dos arquivos na abertura: faltava fonte ou som
    allow_reuse_address = False
    def handle_error(self, *a): pass   # o navegador desistiu de um arquivo no meio
class Servidor6(Servidor): address_family = socket.AF_INET6   # localhost tenta o IPv6 primeiro: sem ninguem ali, cada conexao nova esperava uns 200 ms
if __name__ == "__main__":
    abre = "--sem-abrir" not in sys.argv; url = f"http://localhost:{PORTA}"
    try: s = Servidor(("127.0.0.1", PORTA), Pedido)
    except OSError: s = None   # ja esta rodando
    if abre: webbrowser.open(url)
    if s:
        try: threading.Thread(target=Servidor6(("::1", PORTA), Pedido).serve_forever, daemon=True).start()
        except OSError: pass   # PC sem IPv6
        s.serve_forever()
