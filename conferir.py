"""Mede se o encaixe esta certo. Uso: python conferir.py pasta bass|guitar"""
import json, sys, librosa, numpy as np
pasta, inst = sys.argv[1:3]
notas = json.load(open(f"{pasta}/{inst}.json", encoding="utf-8"))["notas"]
orig = json.load(open(f"{pasta}/f{2 if inst=='bass' else 0}.json", encoding="utf-8"))["notas"]
a, b = np.array([n["t"] for n in orig]), np.array([n["t"] for n in notas])
m, c = np.polyfit(a, b, 1); r = b - (m * a + c)
print(f"{inst}: gravacao = {m:.4f} x tab + {c:.2f}s | desvio da reta: mediana {np.median(abs(r))*1000:.0f} ms, p90 {np.percentile(abs(r),90)*1000:.0f} ms, max {abs(r).max():.2f}s")
for i in range(0, len(a), max(1, len(a)//12)): print(f"   tab {a[i]:6.1f} -> {b[i]:6.1f} (desvio {r[i]:+.2f})")
y, sr = librosa.load(f"{pasta}/{inst}.wav", sr=22050)
C = librosa.feature.chroma_cqt(y=y, sr=sr, hop_length=512, fmin=librosa.note_to_hz("E1"), n_octaves=5)
def acerto(ts):
    ok = []
    for n, t in zip(notas, ts):
        k = int((t + .03) * sr / 512); v = C[:, k:k + 6]
        if v.size: ok.append(n["n"] % 12 in np.argsort(v.mean(1))[-2:])
    return 100 * np.mean(ok)
print(f"   nota da tab soa no audio: DTW {acerto(b):.0f}% | reta {acerto(m*a+c):.0f}% | deslocado 1,3s (controle) {acerto(b+1.3):.0f}%")

# Acerto por trecho de 20s, testando se um deslocamento fixo bateria melhor
des = np.arange(-.5, .51, .05)
on = np.maximum(0, np.diff(C, axis=1, prepend=0))
def nota_ataque(sel, dx):
    return np.mean([on[notas[i]["n"] % 12, max(0, int((b[i] + dx) * sr / 512) - 1):int((b[i] + dx) * sr / 512) + 3].max(initial=0) for i in sel])
for t0 in range(0, int(b.max()), 20):
    sel = [i for i in range(len(b)) if t0 <= b[i] < t0 + 20]
    if len(sel) > 4:
        v = [nota_ataque(sel, d) for d in des]
        print(f"   {t0:3d}s: {len(sel):3d} notas, melhor deslocamento {des[int(np.argmax(v))]:+.2f}s, base {np.median(b[sel]-m*a[sel]):+.2f}")
