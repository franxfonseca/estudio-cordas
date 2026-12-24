"""Instrumento limpo -> passado pelos efeitos sugeridos no som.json (a pedaleira manda o som ja com efeito)."""
import sys, numpy as np, soundfile as sf, pathlib, librosa
from scipy.signal import fftconvolve, butter, sosfilt
sys.path.insert(0,'.'); import tela
P=pathlib.Path('musicas/do-i-wanna-know'); sr=44100; rng=np.random.default_rng(2)
def trem(y,p): return y*(1-p*(.5+.5*np.sin(2*np.pi*85/60*4*np.arange(len(y))/sr)))
def reverb(y,m):
    t=np.arange(int(1.2*sr))/sr; h=rng.normal(size=len(t))*np.exp(-t*6); h/=np.sqrt((h**2).sum())
    return y+m*fftconvolve(y,h)[:len(y)]
def drive(y,g): return .15*sosfilt(butter(2,5000,fs=sr,output='sos'),np.tanh(g*y/.12))
def eco(y,ms,m): k=int(ms*sr/1000); z=y.copy(); z[k:]+=m*y[:-k]; return z
for i in ('guitar','guitar_2','bass'):
    y=sf.read(P/f'sint_{i}.wav')[0][:sr*130]
    if i=='guitar':
        y=drive(trem(y,.25),12); y=.8*y+.2*librosa.effects.pitch_shift(y,sr=sr,n_steps=12); y=reverb(eco(y,120,.12),.2)
    elif i=='guitar_2': y=reverb(drive(trem(y,.5),3),.2)
    else: y=.12*np.tanh(y/.12*1.5)
    sf.write(P/f'fx_{i}.wav',y.astype(np.float32),sr); tela.mp3(P,f'fx_{i}')
