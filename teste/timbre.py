"""Mede pistas do timbre no stem: distorcao, brilho, tremolo, estereo. Uso: timbre.py stem.wav"""
import sys, numpy as np, librosa
y,sr=librosa.load(sys.argv[1],sr=44100,mono=False)
m=y.mean(0);s=(y[0]-y[1])/2
print("dur",len(m)/sr,"lado/meio dB",20*np.log10(s.std()/m.std()))
for a in range(0,int(len(m)/sr),20):
    x=m[a*sr:(a+20)*sr];lado=s[a*sr:(a+20)*sr]
    if x.std()<1e-3: print(a,"-");continue
    S=np.abs(librosa.stft(x,n_fft=4096))**2;f=librosa.fft_frequencies(sr=sr,n_fft=4096);T=S.sum()
    b=[10*np.log10(S[(f>=l)&(f<h)].sum()/T+1e-9) for l,h in((0,120),(120,300),(300,800),(800,2000),(2000,5000),(5000,12000))]
    e=librosa.feature.rms(y=x,frame_length=1024,hop_length=441)[0];l=20*np.log10(e+1e-5)
    k=np.ones(50)/50;d=(l-np.convolve(l,k,'same'))[50:-50];F=np.abs(np.fft.rfft(d*np.hanning(len(d))));q=np.fft.rfftfreq(len(d),.01)
    w=(q>2.5)&(q<12);p=np.argsort(np.where(w,F,0))[-3:][::-1]
    print(a,"dB",round(20*np.log10(x.std())),"crista",round(20*np.log10(np.abs(x).max()/x.std())),"bandas",np.round(b).astype(int),"lado",round(20*np.log10(lado.std()/x.std())),"mod Hz",np.round(q[p],1),np.round(F[p]/np.median(F[w]),1))
