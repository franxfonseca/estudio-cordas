"""Fila automatica: pega os MP3 da pasta entrada/, separa os instrumentos, testa as versoes da tab e deixa a musica pronta no jogo.
Uso: python preparar.py [entrada] [saida]   (ou dois cliques em "Adicionar musicas.bat"). Nao usa internet nem IA paga."""
import json, re, shutil, subprocess, sys, time, unicodedata
from pathlib import Path
import imageio_ffmpeg, librosa, numpy as np, soundfile as sf
from alinhar import alinhar
from ritmo import ritmo
from tela import montar
RAIZ = Path(__file__).parent.resolve()
ENTRADA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "entrada"
SAIDA = Path(sys.argv[2]) if len(sys.argv) > 2 else RAIZ / "musicas"
LISTA = json.loads((RAIZ / "musicas.json").read_text(encoding="utf-8"))
SONS = {".mp3", ".m4a", ".wav", ".flac", ".ogg", ".opus", ".webm", ".wma", ".aac"}
NAO_E_GUITARRA = re.compile(r"voc|voz|vox|voice|voix|chant|choeur|choir|piano|synth|clav|organ|strings|keyb|harmonic|k[ei]+dis|wright|^song$|train|helic|bercy|arrang|^ian$|^jon$|effect", re.I)
baixa = lambda s: unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower().replace("'", "")
palavras = lambda s: re.findall(r"[a-z0-9]+", baixa(s))

def de_quem(arq):
    """Acha a musica pelo nome do arquivo: todas as palavras do nome precisam aparecer em sequencia; o artista desempata."""
    tem = " " + " ".join(palavras(arq.stem)) + " "; achou = []
    for k, m in LISTA.items():
        nomes = [m["nome"], *m.get("apelidos", [])]
        n = max((len(p) for p in (" ".join(palavras(x)) for x in nomes) if f" {p} " in tem), default=0)
        if n: achou.append((sum(p in tem.split() for p in palavras(m["artista"]) if p != "the") > 0, n, k))
    return max(achou)[2] if achou else None

def ler(tab, *a):
    r = subprocess.run(["node", str(RAIZ / "ler_tab.mjs"), str(tab), *a], capture_output=True, encoding="utf-8")
    if r.returncode: raise RuntimeError("tab ilegivel: " + r.stderr[-200:])
    return json.loads(r.stdout[r.stdout.index("[{" if not a else '{"nome"'):])

def afinacao_boa(c):
    """So afinacao padrao ou drop D: o Francisco nao quer reafinar o instrumento de uma musica para outra"""
    return c[1:] in ([33, 38, 43], [45, 50, 55, 59, 64]) and c[0] in (26, 28, 38, 40)

def faixas(tab):
    """Um baixo e ate 3 guitarras, da que toca em mais compassos para a que toca em menos; ignora voz, teclado e faixas repetidas."""
    b, g = [], []
    for f in ler(tab):
        c = f["cordas"]
        if not c or min(c) <= 0: continue
        baixo = min(c) < 35 and len(c) <= 5
        if not afinacao_boa(c): continue
        if NAO_E_GUITARRA.search(f["nome"].strip()) or not baixo and len(c) < 6: continue
        d = ler(tab, str(f["i"]))
        if len(d["notas"]) < 30: continue
        ini = np.array([n["t"] for n in d["notas"]]); d["cobre"] = len(np.unique(ini // 2))
        d["marca"] = {(round(n["t"], 1), n["n"]) for n in d["notas"]}
        (b if baixo else g).append(d)
    def limpa(l, n):
        s = []
        for d in sorted(l, key=lambda d: -d["cobre"]):
            if all(len(d["marca"] & o["marca"]) < .9 * len(d["marca"]) for o in s): s.append(d)
        return s[:n]
    return limpa(b, 1), limpa(g, 3)

class Som:
    def __init__(s, wav):
        y, s.sr = librosa.load(wav, sr=22050); s.wav, s.dur = wav, len(y) / s.sr
        s.C = librosa.feature.chroma_cqt(y=y, sr=s.sr, hop_length=512, fmin=librosa.note_to_hz("E1"), n_octaves=5); s.on = np.maximum(0, np.diff(s.C, axis=1, prepend=0)); s.top = np.argsort(s.C, axis=0)
    def soa(s, notas, ts):
        ok = []
        for n, t in zip(notas, ts):
            k = int((t + .03) * s.sr / 512); v = s.C[:, max(0, k):k + 6]
            ok.append(v.shape[1] > 0 and n["n"] % 12 in np.argsort(v.mean(1))[-2:])
        return 100 * float(np.mean(ok))
    def nota(s, notas, tempo):
        """Quanto a tab soa na gravacao, menos o que soaria por acaso (deslocada 1,3 s)"""
        ts = np.array([tempo(n["t"]) for n in notas]); return s.soa(notas, ts) - s.soa(notas, ts + 1.3)
    def trechos_ruins(s, notas, tempo):
        """Trechos de 20 s em que a tab bateria melhor se andasse mais de 0,1 s"""
        ts = np.array([tempo(n["t"]) for n in notas]); des = np.arange(-.5, .51, .05); ruins = 0; total = []
        for t0 in range(0, int(ts.max()), 20):
            sel = [i for i in range(len(ts)) if t0 <= ts[i] < t0 + 20]
            if len(sel) < 8: continue
            def v(dx): return np.mean([s.on[notas[i]["n"] % 12, max(0, int((ts[i] + dx) * s.sr / 512) - 1):max(0, int((ts[i] + dx) * s.sr / 512)) + 3].max(initial=0) for i in sel])
            q = [v(d) for d in des]; j = int(np.argmax(q)); total.append(t0)
            if abs(des[j]) > .1 and q[j] > 1.15 * v(0): ruins += 1; total[-1] = -t0 - 1
        return [-t - 1 for t in total if t < 0], len(total)

def encaixa(d, som):
    """Tenta no tom da tab; se bater mal, testa a tab afinada ate 1 tom acima ou abaixo"""
    melhor = None
    for tom in (0, -1, 1, -2, 2):
        notas = [{**n, "n": n["n"] + tom} for n in d["notas"]]; _, _, tempo = alinhar(notas, som.wav); v = som.nota(notas, tempo)
        if melhor is None or v > melhor[0] + 5: melhor = (v, tom, tempo)
        if tom == 0 and v >= 22: break
    return melhor

def separa(arq, pasta):
    pasta.mkdir(parents=True, exist_ok=True)
    if not (pasta / "sem_guitar.wav").exists():
        subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-v", "error", "-i", str(arq), "-vn", "-ac", "2", "-ar", "44100", str(pasta / "entra.wav")], check=True)
        print("  separando os instrumentos...", flush=True)
        subprocess.run([sys.executable, str(RAIZ / "separar.py"), str(pasta / "entra.wav"), str(pasta)], check=True, capture_output=True)

def prepara(arq, k):
    m, pasta, t0 = LISTA[k], RAIZ / ".trabalho" / k, time.time(); separa(arq, pasta)
    sons = {"bass": Som(pasta / "bass.wav"), "guitar": Som(pasta / "guitar.wav")}; opcoes = []
    for tab in sorted((RAIZ / "tabs" / k).glob("*.gp*")):
        try:
            b, g = faixas(tab)
            if not b and not g: continue
            r = {i: encaixa(l[0], sons[i]) for i, l in (("bass", b), ("guitar", g)) if l}
            # Se um instrumento encaixou bem melhor, o outro pega o tempo dele: os dois tocam juntos
            for i, o, l in (("bass", "guitar", b), ("guitar", "bass", g)):
                if i in r and o in r:
                    v = sons[i].nota([{**n, "n": n["n"] + r[i][1]} for n in l[0]["notas"]], r[o][2])
                    if v > r[i][0] + 3: r[i] = (v, r[i][1], r[o][2])
            geral = (max(r["bass"][0], 0) if "bass" in r else -15) + (max(r["guitar"][0], 0) if "guitar" in r else -15)
            opcoes.append((geral, tab.name, r, {"bass": b, "guitar": g})); print(f"  {tab.name}: " + ", ".join(f"{'baixo' if i == 'bass' else 'guitarra'} {v[0]:.0f}" for i, v in r.items()), flush=True)
        except Exception as e: print(f"  {tab.name}: pulei ({str(e)[:120]})", flush=True)
    if not opcoes: raise RuntimeError("nenhuma tab serviu")
    _, nome_tab, r, partes = max(opcoes, key=lambda o: o[0]); avisos, primeiro = [], True
    for i, l in partes.items():
        rotulo = "baixo" if i == "bass" else "guitarra"
        if not l: avisos.append(f"tab sem {rotulo}"); continue
        v, tom, tempo = r[i]; ruins, total = sons[i].trechos_ruins([{**n, "n": n["n"] + tom} for n in l[0]["notas"]], tempo); fim = sons[i].dur
        if v < 12: avisos.append(f"{rotulo} bate pouco com a gravacao ({v:.0f})")
        if tom: avisos.append(f"{rotulo}: a gravacao soa {abs(tom)} semitom(s) {'abaixo' if tom < 0 else 'acima'} da tab, afine o instrumento assim")
        if len(ruins) > max(1, total * .45): avisos.append(f"{rotulo} fora do tempo perto de " + ", ".join(f"{t // 60}:{t % 60:02d}" for t in ruins[:6]))
        for j, d in enumerate(l):
            notas = []
            for n in d["notas"]:
                a = tempo(n["t"])
                if 0 <= a < fim - .1: notas.append({**n, "t": round(a, 3), "d": round(max(tempo(n["d"]), a + .08), 3)})
            if len(notas) < .9 * len(d["notas"]): avisos.append(f"{rotulo}: {len(d['notas']) - len(notas)} notas caem fora da gravacao")
            if not notas: continue
            marcas = d["secoes"] or [[f"Compassos {c + 1} a {min(c + 8, len(d['compassos']))}", c + 1] for c in range(0, len(d["compassos"]), 8)]
            secoes = [{"nome": n, "t": round(max(0, tempo(d["compassos"][c - 1])), 3)} for n, c in marcas]
            montar(pasta, m["nome"], notas, d["cordas"], i, "" if j == 0 else f"_{j + 1}", {"faixa": d["faixa"].strip() or f"{rotulo.title()} {j + 1}", "secoes": secoes, "batidas": [[round(tempo(t), 3), f] for t, f in d["batidas"]]}, audio=primeiro); primeiro = False
    ritmo(pasta)   # batidas e voz para a banda do palco
    y = np.abs(sf.read(pasta / "original.wav")[0].mean(1)); picos = np.array([b.max() for b in np.array_split(y, 160)])
    (pasta / "musica.json").write_text(json.dumps({"artista": m["artista"], "onda": [round(float(v), 3) for v in picos / picos.max()], "tab": nome_tab}, ensure_ascii=False), encoding="utf-8")
    destino = SAIDA / k; destino.mkdir(parents=True, exist_ok=True)
    for f in [*pasta.glob("*.mp3"), *pasta.glob("*.json")]: shutil.copy(f, destino / f.name)
    shutil.rmtree(pasta)   # so a pasta de trabalho criada aqui
    feitas = ENTRADA / "prontas"; feitas.mkdir(exist_ok=True); arq.replace(feitas / arq.name)
    return {"tab": nome_tab, "baixo": round(r["bass"][0]) if "bass" in r else None, "guitarra": round(r["guitar"][0]) if "guitar" in r else None, "avisos": avisos, "min": round((time.time() - t0) / 60, 1)}

if __name__ == "__main__":
    try:   # deixa o PC livre para o resto
        import ctypes; ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x4000)
    except Exception: pass
    ENTRADA.mkdir(exist_ok=True); arqs = sorted(a for a in ENTRADA.iterdir() if a.suffix.lower() in SONS)
    rel = ENTRADA / "relatorio.json"; relatorio = json.loads(rel.read_text(encoding="utf-8")) if rel.exists() else {}
    print(f"{len(arqs)} arquivo(s) na pasta entrada."); perdidos = []
    for n, a in enumerate(arqs, 1):
        k = de_quem(a)
        if not k: perdidos.append(a.name); print(f"[{n}/{len(arqs)}] {a.name}: nao reconheci a musica pelo nome do arquivo"); continue
        print(f"[{n}/{len(arqs)}] {LISTA[k]['nome']}", flush=True)
        if (SAIDA / k / "resto.mp3").exists(): print("  ja esta no jogo, pulei"); continue
        try: relatorio[k] = prepara(a, k)
        except Exception as e: relatorio[k] = {"avisos": [f"FALHOU: {str(e)[:300]}"]}
        r = relatorio[k]; print("  " + ("ATENCAO: " + "; ".join(r["avisos"]) if r["avisos"] else "pronta, sem avisos") + (f" ({r['min']} min)" if "min" in r else ""), flush=True)
        rel.write_text(json.dumps(relatorio, ensure_ascii=False, indent=1), encoding="utf-8")
    # Musicas que entraram antes de existir o palco: separa de novo so para achar as batidas e a voz
    for a in sorted((ENTRADA / "prontas").glob("*")) if (ENTRADA / "prontas").exists() else []:
        k = de_quem(a)
        if k and (SAIDA / k).exists() and not (SAIDA / k / "palco.json").exists():
            print(f"[palco] {LISTA[k]['nome']}", flush=True); w = RAIZ / ".trabalho" / k; separa(a, w); ritmo(w, SAIDA / k); shutil.rmtree(w)
    faltam = [m["nome"] for k, m in LISTA.items() if not (SAIDA / k / "resto.mp3").exists()]
    print(f"\nNo jogo: {len(LISTA) - len(faltam)} de {len(LISTA)}. Aperte F5 no jogo para ver as novas.")
    if perdidos: print("Renomeie com o nome da musica: " + ", ".join(perdidos))
