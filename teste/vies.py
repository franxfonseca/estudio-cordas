import librosa,numpy as np
y,sr=librosa.load('teste/ht/bass.wav',sr=22050)
p=librosa.onset.onset_detect(y=y,sr=sr,hop_length=256)
b=librosa.onset.onset_detect(y=y,sr=sr,hop_length=256,backtrack=True)
print('pico - inicio do ataque, mediana ms:',np.median(p-b)*256/sr*1000)
# instante em que a energia sobe mais rapido, perto de cada ataque
e=librosa.feature.rms(y=y,frame_length=256,hop_length=64)[0]
v=[]
for k in p:
    c=k*4; a=max(0,c-24); g=np.diff(e[a:c+16]); v.append((a+np.argmax(g)-c)*64/sr*1000)
print('subida real da energia vs pico, mediana ms:',np.median(v))
