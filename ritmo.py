"""Tira da gravacao separada o que a banda do palco precisa: batidas da bateria e quando o vocalista canta.
Grava palco.json: bat = [[segundo, "b" bumbo | "c" caixa | "h" chimbal | "p" prato], ...], voz = abertura da boca de 0 a 3, 12 por segundo.
Uso: python ritmo.py pasta_com_wavs [pasta_destino]"""
import json, sys
from pathlib import Path
import librosa, numpy as np

def ritmo(pasta, destino=None):
    pasta = Path(pasta); y, sr = librosa.load(pasta / "drums.wav", sr=22050); hop = 256
    S = np.abs(librosa.stft(y, n_fft=1024, hop_length=hop)); f = librosa.fft_frequencies(sr=sr, n_fft=1024)
    faixa = lambda a, b: np.log1p(20 * S[(f >= a) & (f < b)]).mean(0)
    sobe = lambda e: np.maximum(0, np.diff(e, prepend=e[0]))
    grave, meio, agudo = faixa(30, 130), faixa(180, 2500), faixa(6000, 11000); g, m, a = sobe(grave), sobe(meio), sobe(agudo)
    norma = lambda x: x / (np.percentile(x, 99.5) + 1e-9)
    g, m, a = norma(g), norma(m), norma(a); tudo = np.maximum(np.maximum(g, m), .8 * a)
    picos = librosa.util.peak_pick(tudo, pre_max=5, post_max=5, pre_avg=20, post_avg=20, delta=.12, wait=7); bat = []
    for p in picos:
        j = slice(max(0, p - 2), p + 3); G, M, A = g[j].max(), m[j].max(), a[j].max(); t = round(p * hop / sr, 3)
        dura = agudo[p + 25:p + 40].mean() / (agudo[max(0, p):p + 4].max() + 1e-9) if p + 40 < len(agudo) else 0   # prato continua soando
        if G > .3: bat.append([t, "b"])
        if M > .45 and M > G * .8: bat.append([t, "c"])
        if A > .7 and dura > .62: bat.append([t, "p"])
        elif A > .15 and not (M > .45 and M > G * .8): bat.append([t, "h"])
    v, sr = librosa.load(pasta / "vocals.wav", sr=22050); n = sr // 12
    e = np.array([np.sqrt((v[i:i + n] ** 2).mean()) for i in range(0, len(v) - n, n)]); topo = np.percentile(e, 97) + 1e-9
    voz = "".join(str(int(np.clip(x / topo * 3.6, 0, 3))) if x > topo * .13 else "0" for x in e)
    (Path(destino or pasta) / "palco.json").write_text(json.dumps({"bat": bat, "voz": voz}), encoding="utf-8")
    return bat, voz

if __name__ == "__main__":
    b, v = ritmo(*sys.argv[1:3]); print({k: sum(x[1] == k for x in b) for k in "bchp"}, f"canta {100 * sum(c != '0' for c in v) / len(v):.0f}% do tempo")
