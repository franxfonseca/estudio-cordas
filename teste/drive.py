"""Drive realista: chiado e zumbido antes do ganho, nota anterior vazando sobre a proxima. Gera limpo, drive medio e alto."""
import json,sys,numpy as np,soundfile as sf,pathlib
sys.path.insert(0,'.');import tela
from scipy.signal import butter,sosfilt
P=pathlib.Path('musicas/do-i-wanna-know');sr=44100;rng=np.random.default_rng(5)
N=[n for n in json.load(open(P/'guitar.json',encoding='utf-8'))['notas'] if n['t']<32]
y=np.zeros(sr*36)
for n in N:
    d=min(n['d']-n['t'],3)+.12;x=np.arange(int(d*sr))/sr;f=440*2**((n['n']-69)/12);a=int((n['t']+rng.normal(0,.02))*sr)   # mao humana: +-20 ms
    s=sum(np.sin(2*np.pi*f*h*(1+.0002*h*h)*x+rng.uniform(0,6))*np.exp(-x*(.6+.5*h))/h for h in range(1,12))*np.minimum(1,x/.003)*np.clip((d-x)/.12,0,1)
    s+=rng.normal(size=len(x))*np.exp(-x*150)*.5
    y[a:a+len(s)]+=.12*rng.uniform(.6,1.2)*s
t=np.arange(len(y))/sr;y+=.0006*np.sin(2*np.pi*60*t)+.0004*np.sin(2*np.pi*180*t)+rng.normal(size=len(y))*.0004
lp=butter(2,5500,fs=sr,output='sos');hp=butter(1,120,fs=sr,output='sos',btype='high')
for nome,g in(('limpo',0),('medio',12),('alto',60)):
    z=y if not g else .16*sosfilt(lp,np.tanh(g*sosfilt(hp,y)/.12+.15)-np.tanh(.15))
    sf.write(P/f'dr_{nome}.wav',z.astype(np.float32),sr);tela.mp3(P,f'dr_{nome}')
