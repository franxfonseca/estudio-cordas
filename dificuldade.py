"""Mede a dificuldade de cada musica pelas tabs: velocidade, saltos no braco, acordes e tecnicas. Grava .trabalho/dificuldade.json"""
import json, sys, numpy as np
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
sys.argv = ["x"]; import preparar as p
def mede(d):
    t = {}
    for n in d["notas"]: t.setdefault(round(n["t"], 2), []).append(n)
    ts = np.array(sorted(t)); dur = max(30, ts[-1] - ts[0]); jan = [((ts >= a) & (ts < a + 5)).sum() / 5 for a in np.arange(ts[0], ts[-1], 2.5)]
    casa = [np.mean([n["f"] for n in t[x] if n["f"]] or [0]) for x in ts]; muda = sum(sorted((n["c"], n["f"]) for n in t[a]) != sorted((n["c"], n["f"]) for n in t[b]) for a, b in zip(ts, ts[1:])) / dur
    return float(np.percentile(jan, 90) * .5 + np.mean(jan) * .5 + muda * 1.2 + np.abs(np.diff(casa)).sum() / dur * .35 + sum("l" in n for n in d["notas"]) / dur * .8)
def uma(k):
    b, g, ruim = [], [], []
    for tab in sorted((p.RAIZ / "tabs" / k).glob("*.gp*")):
        try:
            x, y = p.faixas(tab); b += [mede(x[0])] if x else []; g += [mede(y[0])] if y else []
            if not x or not y: ruim.append(tab.name)
        except Exception as e: ruim.append(f"{tab.name}: {str(e)[:80]}")
    return k, {"baixo": round(float(np.median(b)), 1) if b else None, "guitarra": round(float(np.median(g)), 1) if g else None, "ruim": ruim}
with ThreadPoolExecutor(4) as ex: r = dict(ex.map(uma, p.LISTA))
(p.RAIZ / ".trabalho").mkdir(exist_ok=True); (p.RAIZ / ".trabalho" / "dificuldade.json").write_text(json.dumps(r))
for k, v in sorted(r.items(), key=lambda x: (x[1]["baixo"] or 0) + (x[1]["guitarra"] or 0)): print(k, v["guitarra"], v["baixo"], v["ruim"] or "")
