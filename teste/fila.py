"""Confere o alarme da fila: a musica aprovada nao pode dar aviso; tab errada, atrasada ou em outro tom precisa dar."""
import json, sys, numpy as np
from pathlib import Path
R = Path(__file__).parent.parent; sys.path.insert(0, str(R)); sys.argv = ["x"]
import preparar as p
base, nova = R / "musicas/do-i-wanna-know", R / ".teste_fila/musicas/do-i-wanna-know"; igual = lambda t: t
for i in ("bass", "guitar"):
    s = p.Som(base / f"{i}.wav"); a = json.loads((base / f"{i}.json").read_text(encoding="utf8"))["notas"]
    if (nova / f"{i}.json").exists():
        b = json.loads((nova / f"{i}.json").read_text(encoding="utf8"))["notas"]; m = min(len(a), len(b)); print(i, "aprovada x fila:", len(a), len(b), "notas, diferenca max", round(max(abs(a[j]["t"] - b[j]["t"]) for j in range(m)) * 1000), "ms")
    for nome, f in (("aprovada", igual), ("+0,2 s", lambda t: t + .2), ("-0,3 s", lambda t: t - .3), ("escorrega 0,5 s no fim", lambda t: t + max(0, t - 130) * .5 / 130)):
        r, tot = s.trechos_ruins(a, f); print(f"  {nome}: nota {s.nota(a, f):.0f}, trechos ruins {len(r)} de {tot}")
    b, g = p.faixas(next((R / "tabs/hold-the-line").glob("*4.gp3"))); d = (b if i == "bass" else g)[0]; v, tom, _ = p.encaixa(d, s); print(f"  tab de outra musica: nota {v:.0f} (tom {tom})")
    t = {"notas": [{**n, "n": n["n"] + 1} for n in a]}; v, tom, _ = p.encaixa(t, s); print(f"  tab 1 semitom acima: nota {v:.0f}, achou tom {tom}")
