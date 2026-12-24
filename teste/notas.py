import librosa, numpy as np
y, sr = librosa.load("teste/ht/bass.wav", sr=22050)
f0, voz, prob = librosa.pyin(y, fmin=38, fmax=400, sr=sr, frame_length=2048, hop_length=256)
on = librosa.onset.onset_detect(y=y, sr=sr, hop_length=256, backtrack=True)
lim = np.append(on, len(f0)); notas=[]
for a,b in zip(lim[:-1], lim[1:]):
    t = f0[a:b][voz[a:b]]
    if len(t) >= 4: notas.append((a*256/sr, int(round(librosa.hz_to_midi(np.median(t))))))
print("ataques", len(on), "| notas com altura", len(notas), "| quadros com altura %.0f%%" % (100*voz.mean()))
from collections import Counter
print(Counter(librosa.midi_to_note(n) for _,n in notas).most_common(14))
print("fora do baixo de 4 cordas (E1-G4):", sum(not 28<=n<=67 for _,n in notas))
print([(round(t,2), librosa.midi_to_note(n)) for t,n in notas[:24]])
