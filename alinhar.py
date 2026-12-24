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
    # Estabiliza: andamento geral (reta robusta) + desvio local pela mediana de 10s.
    # Isso tira o tremido e o escorregao do DTW nas pontas da musica.
    ini = np.array(sorted({n["t"] for n in notas}))
    bruto = np.interp(ini * q, xs, ys) / q
    pares = [(bruto[j] - bruto[i]) / (ini[j] - ini[i]) for i in range(len(ini)) for j in range(i + 1, len(ini)) if ini[j] - ini[i] > 0.3 * (ini[-1] - ini[0])]
    m = float(np.median(pares)) if pares else 1.0
    desvio = bruto - m * ini
    local = np.array([np.median(desvio[abs(ini - t) <= 5]) for t in ini])
    geral = float(np.median(desvio))
    local = np.where(abs(local - geral) > 1.0, geral, local) if abs(desvio - geral).mean() < 0.4 else local
    def tempo(t):
        return float(m * t + np.interp(t, ini, local))
    # Gravacao com andamento firme: acha a reta exata pelo ataque das cordas (precisao ~10 ms)
    firme = np.percentile(abs(local - geral), 90) < 0.15 and ini[-1] - ini[0] > 60
    if firme:
        e = librosa.onset.onset_strength(y=y, sr=SR, hop_length=128, n_fft=1024)
        eixo, meio = np.arange(len(e)) * 128 / SR, float(ini.mean())
        c0 = m * meio + geral
        _, m, c = max((np.interp(mm * (ini - meio) + cc, eixo, e).mean(), mm, cc)
                      for mm in np.arange(m - 0.004, m + 0.004, 0.0001) for cc in np.arange(c0 - 0.2, c0 + 0.2, 0.01))
        tempo = lambda t: float(m * (t - meio) + c)
    print(f"andamento {'firme' if firme else 'variavel'}: gravacao = {m:.4f} x tab, comeca em {tempo(0):+.2f}s")
    saida = []
    for n in notas:
        t, d = tempo(n["t"]), tempo(n["d"])
        if len(onsets) and not firme:
            o = onsets[np.argmin(abs(onsets - t))]
            if abs(o - t) < 0.09: t = float(o)
        saida.append({**n, "t": round(t, 3), "d": round(max(d, t + 0.08), 3)})
    return saida, float(custo[-1, -1] / len(cam)), tempo
