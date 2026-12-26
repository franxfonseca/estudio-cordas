"""Baixa do gprotab.net as tabs de Guitar Pro que o jogo usa (lista em tabs.json) para tabs/<musica>/. So usa o Python puro.
Uso: python baixar_tabs.py [musica ...]   Sem nomes, baixa as que faltam. --conferir so testa os enderecos."""
import json, sys, time, urllib.request
from pathlib import Path
RAIZ = Path(__file__).parent.resolve(); LISTA = json.loads((RAIZ / "tabs.json").read_text(encoding="utf-8"))
def pega(url, metodo="GET"):
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}, method=metodo), timeout=30) as r: return r.headers.get("Content-Disposition") or "", r.read()
        except Exception as e:
            if i == 2 or getattr(e, "code", 0) == 404: raise
            time.sleep(4)
if __name__ == "__main__":
    so_ver = "--conferir" in sys.argv; quais = [a for a in sys.argv[1:] if not a.startswith("--")] or list(LISTA); novas, ruins = 0, []
    for k in quais:
        artista, *arqs = LISTA[k]
        for nome in arqs:
            destino = RAIZ / "tabs" / k / nome
            if destino.exists() and not so_ver: continue
            url = f"https://gprotab.net/en/tabs/{artista}/{nome.rsplit('.', 1)[0]}?download"; time.sleep(1)   # com calma, para nao pesar no site
            try:
                cab, dados = pega(url, "HEAD" if so_ver else "GET")
                if ".gp" not in cab.lower() or not so_ver and not (dados[:2] == b"PK" or dados[:3] == b"BCF" or b"FICHIER" in dados[:40]): raise ValueError("nao veio uma tab")
                if not so_ver: destino.parent.mkdir(parents=True, exist_ok=True); destino.write_bytes(dados)
                novas += 1
            except Exception as e: ruins.append(f"{k}/{nome}"); print(f"  {k}/{nome}: {e}", flush=True)
        print(k, flush=True)
    print(f"{novas} {'enderecos certos' if so_ver else 'tabs baixadas'}." + (f" Falharam {len(ruins)}: " + ", ".join(ruins) if ruins else ""))
