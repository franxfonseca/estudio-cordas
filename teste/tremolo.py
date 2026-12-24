"""Espectro da modulacao de volume por canal, em multiplos da batida (85 BPM)."""
import numpy as np, librosa
y,sr=librosa.load('musicas/do-i-wanna-know/guitar.wav',sr=44100,mono=False)
for nome,x in (('E',y[0]),('D',y[1]),('lado',y[0]-y[1])):
  for a,b in ((6,33),(33,70),(70,100),(140,185)):
    e=librosa.feature.rms(y=x[a*sr:b*sr],frame_length=1024,hop_length=441)[0];l=np.maximum(20*np.log10(e+1e-5),-60);l-=l.mean()
    F=np.abs(np.fft.rfft(l*np.hanning(len(l))));q=np.fft.rfftfreq(len(l),.01)/(85/60)
    fundo=lambda c:np.median(F[(abs(q-c)<.8)])
    print(nome,a,b,{c:round(F[abs(q-c)<.06].max()/fundo(c),1) for c in (2,3,4,5,6,7,8)})
