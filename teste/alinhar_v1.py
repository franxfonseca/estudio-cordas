"""Encaixa o tempo da tab no tempo da gravacao (DTW sobre as notas tocadas)."""
import librosa, numpy as np
SR, HOP = 22050, 1024

def alinhar(notas, wav):
    y, _ = librosa.load(wav, sr=SR)
    q = SR / HOP
    real = librosa.feature.chroma_cqt(y=y, sr=SR, hop_length=HOP, fmin=librosa.note_to_hz("E1"), n_octaves=5)
    forca = librosa.feature.rms(y=y, hop_length=HOP)[0][:real.shape[1]]
    real[:, forca < forca.max() * 0.02] = 0
    tab = np.zeros((12, int(max(n["d"] for n in notas) * q) + 2))
    for n in notas:
        a, b = int(n["t"] * q), max(int(n["t"] * q) + 1, int(n["d"] * q))
        tab[n["n"] % 12, a:b] = 1
    def ataque(c):
        d = np.maximum(0, np.diff(c, axis=1, prepend=0))
        return d + 0.5 * np.roll(d, 1, axis=1)
    def norma(c):
        c = np.vstack([c, ataque(c)]) + 0.02
        return c / np.linalg.norm(c, axis=0)
    custo, cam = librosa.sequence.dtw(norma(tab), norma(real), metric="cosine", weights_mul=np.array([1, 1.05, 1.05]))
    cam = cam[::-1]
    xs = np.unique(cam[:, 0])
    ys = np.array([np.median(cam[cam[:, 0] == x, 1]) for x in xs])
    onsets = librosa.onset.onset_detect(y=y, sr=SR, hop_length=256, units="time")
    def tempo(t):
        return float(np.interp(t * q, xs, ys) / q)
    saida = []
    for n in notas:
        t, d = tempo(n["t"]), tempo(n["d"])
        if len(onsets):
            o = onsets[np.argmin(abs(onsets - t))]
            if abs(o - t) < 0.09: t = float(o)
        saida.append({**n, "t": round(t, 3), "d": round(max(d, t + 0.08), 3)})
    return saida, float(custo[-1, -1] / len(cam))
