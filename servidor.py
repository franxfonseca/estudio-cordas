"""Servidor local do Estudio de Cordas (so neste PC)."""
import json, re, subprocess, sys, threading, webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse
import imageio_ffmpeg
RAIZ = Path(__file__).parent.resolve()
PORTA = 7780

VELOCIDADES = {"50", "60", "70", "80", "90"}
trava = threading.Lock()
travas = {}

def biblioteca():
    saida = []
    for p in sorted((RAIZ / "musicas").iterdir()):
        partes = []
        for arq in sorted(p.glob("bass*.json")) + sorted(p.glob("guitar*.json")):
            d = json.loads(arq.read_text(encoding="utf-8"))
            partes.append({"id": arq.stem, "inst": d["inst"], "faixa": d.get("faixa", ""), "notas": len(d["notas"])})
        if partes:
            saida.append({"pasta": p.name, "nome": d["nome"], "partes": partes})
    return saida

def som_lento(pasta, nome, v):
    """Desacelera sem mudar o tom; guarda pronto para a proxima vez."""
    p = RAIZ / "musicas" / pasta
    origem, destino = p / f"{nome}.wav", p / "vel" / f"{nome}_{v}.mp3"
    if v not in VELOCIDADES or not re.fullmatch(r"[\w-]+", pasta) or not re.fullmatch(r"\w+", nome) or not origem.is_file(): return None
    with trava: t = travas.setdefault(destino, threading.Lock())
    with t:
        if not destino.exists():
            destino.parent.mkdir(exist_ok=True)
            tmp = destino.with_suffix(".tmp")
            subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-v", "error", "-i", str(origem), "-af", f"rubberband=tempo={int(v)/100}", "-b:a", "192k", "-f", "mp3", str(tmp)],
                           check=True, stdin=subprocess.DEVNULL, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
            tmp.replace(destino)
    return destino.read_bytes()

class Pedido(SimpleHTTPRequestHandler):
    def do_GET(self):
        rota = unquote(urlparse(self.path).path)
        if rota == "/api/musicas":
            return self.enviar(json.dumps(biblioteca()).encode(), "application/json")
        if rota == "/api/som":
            q = {k: v[0] for k, v in parse_qs(urlparse(self.path).query).items()}
            som = som_lento(q.get("pasta", ""), q.get("nome", ""), q.get("v", ""))
            return self.enviar(som, "audio/mpeg") if som else self.send_error(404)
        APP = RAIZ / "app"
        arq = (APP / (rota.lstrip("/") or "index.html")).resolve()
        do_app = arq.is_relative_to(APP) and arq.suffix in (".html", ".js", ".css", ".woff2") and arq.is_file()
        if not do_app: arq = (RAIZ / rota.lstrip("/")).resolve()
        if not do_app and not ((arq.is_relative_to(RAIZ / "musicas") and arq.suffix in (".json", ".mp3") or arq.is_relative_to(RAIZ / "capas") and arq.suffix == ".jpg")) or not arq.is_file():
            return self.send_error(404)
        self.enviar(arq.read_bytes(), {".html": "text/html; charset=utf-8", ".woff2": "font/woff2", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".mp3": "audio/mpeg", ".jpg": "image/jpeg"}[arq.suffix])
    def enviar(self, corpo, tipo):
        self.send_response(200); self.send_header("Content-Type", tipo); self.send_header("Content-Length", str(len(corpo)))
        self.send_header("Cache-Control", "no-cache"); self.end_headers(); self.wfile.write(corpo)
    def log_message(self, *a): pass

class Servidor(ThreadingHTTPServer):
    request_queue_size = 128  # o padrao (5) recusava parte dos arquivos na abertura: faltava fonte ou som
    allow_reuse_address = False
if __name__ == "__main__":
    url = f"http://localhost:{PORTA}"
    try:
        s = Servidor(("127.0.0.1", PORTA), Pedido)
    except OSError:
        if "--sem-abrir" not in sys.argv: webbrowser.open(url)   # ja esta rodando
        sys.exit()
    if "--sem-abrir" not in sys.argv: webbrowser.open(url)
    s.serve_forever()
