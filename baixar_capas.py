"""Baixa a capa do album original de cada musica (campo "album" do musicas.json) para capas/. So para uso neste PC: a pasta fica fora do Git.
Uso: python baixar_capas.py [musica ...]   Sem nomes, baixa as que faltam."""
import json, re, sys, time, unicodedata, urllib.parse, urllib.request
from pathlib import Path
RAIZ = Path(__file__).parent.resolve(); DEST = RAIZ / "capas"
LISTA = json.loads((RAIZ / "musicas.json").read_text(encoding="utf-8"))
def limpa(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower().replace("&", "and").replace("'", "")
    return " ".join(re.findall(r"[a-z0-9]+", re.sub(r"[(\[].*?[)\]]", "", s)))
def pega(u):
    for i in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=20).read()
        except Exception:
            if i == 3: raise
            time.sleep(4 * (i + 1))
def busca(**q): return json.loads(pega("https://itunes.apple.com/" + q.pop("rota") + "?" + urllib.parse.urlencode(q)))["results"]
def acha(artista, album, musica):
    """Procura pelo album, depois pela musica e por fim na lista de albuns do artista (loja dos EUA e do Brasil)"""
    vistos = set()
    for pais in ("US", "BR"):
        for q in ({"rota": "search", "term": f"{artista} {album}", "entity": "album", "limit": 50}, {"rota": "search", "term": f"{artista} {musica}", "entity": "song", "limit": 100}, None):
            if q is None:
                ids = [x["artistId"] for x in r if x.get("artistId")] if (r := vindos) else []
                if not ids: continue
                q = {"rota": "lookup", "id": max(set(ids), key=ids.count), "entity": "album", "limit": 200}
            vindos = [x for x in busca(**q, country=pais) if limpa(x.get("artistName", "")).removeprefix("the ") == limpa(artista).removeprefix("the ")]; time.sleep(2)
            vistos |= {x.get("collectionName", "") for x in vindos}
            # o nome limpo tem de bater; de preferencia sem "(Deluxe)" etc., e o lancamento mais antigo
            bons = [x for x in vindos if limpa(x.get("collectionName", "")) == limpa(album) and "artworkUrl100" in x and not re.search(r"\blive\b|single|karaoke", x["collectionName"], re.I)]
            if bons: return min(bons, key=lambda x: (bool(re.search(r"[(\[]", x["collectionName"])), x["releaseDate"]))
    print("   achei so:", sorted(vistos)[:14])
if __name__ == "__main__":
    DEST.mkdir(exist_ok=True); feitos = {}
    for k, m in LISTA.items():
        if sys.argv[1:] and k not in sys.argv[1:] or not sys.argv[1:] and (DEST / f"{k}.jpg").exists(): continue
        if not m.get("album"): print(k, "sem album no musicas.json"); continue
        c = (m["artista"], m["album"])
        if c not in feitos:
            x = acha(*c, m["nome"]); feitos[c] = x and (x, pega(x["artworkUrl100"].replace("100x100bb", "700x700bb")))
        if not feitos[c]: print("FALTOU", k, c); continue
        x, img = feitos[c]; (DEST / f"{k}.jpg").write_bytes(img); print(f"{k}: {x['collectionName']} ({x['releaseDate'][:4]}) {len(img) // 1024} KB", flush=True)
