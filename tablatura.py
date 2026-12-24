"""Ouve o baixo separado, acha as notas e escolhe corda/casa.
Uso: python tablatura.py pasta_da_musica "Nome"  -> gera jogar.html na pasta"""
import sys
from pathlib import Path
import librosa, numpy as np
from tela import montar

pasta, nome = Path(sys.argv[1]), sys.argv[2]
CORDAS = [28, 33, 38, 43]  # E A D G
SR, HOP = 22050, 256

y, _ = librosa.load(pasta / "bass.wav", sr=SR)
f0, voz, _ = librosa.pyin(y, fmin=38, fmax=400, sr=SR, frame_length=2048, hop_length=HOP)
ataques = librosa.onset.onset_detect(y=y, sr=SR, hop_length=HOP, backtrack=True)
notas = []
for a, b in zip(ataques, np.append(ataques[1:], len(f0))):
    com_som = np.flatnonzero(voz[a:b])
    if len(com_som) < 4:
        continue
    altura = int(round(float(librosa.hz_to_midi(np.median(f0[a:b][com_som])))))
    notas.append({"t": round(a * HOP / SR, 3), "d": round((a + com_som[-1] + 1) * HOP / SR, 3), "n": altura})

# Escolhe o caminho com menos deslocamento da mao no braco
def opcoes(n):
    return [(c, n - s) for c, s in enumerate(CORDAS) if 0 <= n - s <= 20]
notas = [n for n in notas if opcoes(n["n"])]
custo = lambda casa: casa * 0.15
tabela = [{o: (custo(o[1]), None) for o in opcoes(notas[0]["n"])}]
for nota in notas[1:]:
    linha = {}
    for o in opcoes(nota["n"]):
        linha[o] = min(((c + custo(o[1]) + (abs(o[1] - p[1]) if o[1] and p[1] else 0) + 0.3 * abs(o[0] - p[0]), p)
                        for p, (c, _) in tabela[-1].items()), key=lambda v: v[0])
    tabela.append(linha)
atual = min(tabela[-1], key=lambda o: tabela[-1][o][0])
for i in range(len(notas) - 1, -1, -1):
    notas[i]["c"], notas[i]["f"] = atual
    atual = tabela[i][atual][1]

montar(pasta, nome, notas, CORDAS)
print(len(notas), "notas | casa maxima", max(n["f"] for n in notas), "| por corda", [sum(n["c"] == c for n in notas) for c in range(4)])
