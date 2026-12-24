"""Usa uma tab pronta. Uso: python importar.py pasta_da_musica tab.gp [bass|guitar] [numero_da_faixa]
Sem numero, importa todas as faixas do instrumento. secoes.json opcional: [["Refrao", compasso], ...]"""
import json, subprocess, sys
from pathlib import Path
from alinhar import alinhar
from tela import montar
pasta, tab = Path(sys.argv[1]), sys.argv[2]
inst = sys.argv[3] if len(sys.argv) > 3 else "bass"
def ler(*a):
    r = subprocess.run(["node", str(Path(__file__).parent / "ler_tab.mjs"), tab, *a], capture_output=True, encoding="utf-8")
    if r.returncode: sys.exit("Nao consegui ler a tab: " + r.stderr[-600:])
    return json.loads(r.stdout)
faixas = ler()
print("Faixas:", *(f"{f['i']}={f['nome']}({len(f['cordas'])} cordas)" for f in faixas))
def serve(f):
    c = f["cordas"]
    return bool(c) and min(c) > 0 and (min(c) < 35 and len(c) <= 5 if inst == "bass" else len(c) >= 6)
escolhidas = [f for f in faixas if (str(f["i"]) == sys.argv[4] if len(sys.argv) > 4 else serve(f))]
if not escolhidas: sys.exit(f"Nenhuma faixa de {inst}; informe o numero.")
partes = [d for d in (ler(str(f["i"])) for f in escolhidas) if d["notas"]]
# A primeira faixa define o encaixe; as outras do mesmo instrumento seguem o mesmo tempo
notas, custo, tempo = alinhar(partes[0]["notas"], pasta / f"{inst}.wav")
nome = partes[0]["nome"].strip(" -") or pasta.name.replace("-", " ").title()
for i, d in enumerate(partes):
    if i: notas = [{**n, "t": round(tempo(n["t"]), 3), "d": round(max(tempo(n["d"]), tempo(n["t"]) + 0.08), 3)} for n in d["notas"]]
    marcas = d["secoes"]
    if (pasta / "secoes.json").exists(): marcas = json.loads((pasta / "secoes.json").read_text(encoding="utf-8"))
    if not marcas: marcas = [[f"Compassos {c + 1} a {min(c + 8, len(d['compassos']))}", c + 1] for c in range(0, len(d["compassos"]), 8)]
    secoes = [{"nome": n, "t": round(max(0, tempo(d["compassos"][c - 1])), 3)} for n, c in marcas]
    montar(pasta, nome, notas, d["cordas"], inst, "" if i == 0 else f"_{i + 1}", {"faixa": d["faixa"], "secoes": secoes, "batidas": [[round(tempo(t), 3), f] for t, f in d["batidas"]]}, audio=i == 0)
    print(f"{inst}: {len(notas)} notas de '{d['faixa']}', {len(secoes)} secoes, custo {custo:.3f}")
# Capa da biblioteca: a onda da musica e o artista (se o arquivo ja existe, respeita o que foi escrito a mao)
import numpy as np, soundfile as sf
capa = pasta / "musica.json"
info = json.loads(capa.read_text(encoding="utf-8")) if capa.exists() else {}
y = np.abs(sum(sf.read(pasta / f"{n}{inst}.wav")[0].mean(1) for n in ("", "sem_")))
picos = np.array([b.max() for b in np.array_split(y, 160)])
capa.write_text(json.dumps({"artista": partes[0]["artista"], "onda": [round(float(v), 3) for v in picos / picos.max()], **info}, ensure_ascii=False), encoding="utf-8")
# Treino guardado sem uso (ver LEIA-ME): com True, deixa prontas as velocidades lentas
TREINO = False
if TREINO:
    from concurrent.futures import ThreadPoolExecutor
    from servidor import VELOCIDADES, som_lento
    with ThreadPoolExecutor(4) as ex:
        prontos = list(ex.map(lambda a: som_lento(pasta.resolve().name, *a), [(n, v) for n in ("bass", "guitar", "resto") for v in sorted(VELOCIDADES)]))
    print(f"{sum(p is not None for p in prontos)} audios de treino prontos")
