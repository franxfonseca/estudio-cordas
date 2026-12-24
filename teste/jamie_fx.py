"""Jamie com tremolo a 6 pulsos por batida: palhetando tudo e segurando a nota (o efeito faz o pulso)."""
import json,sys,numpy as np,soundfile as sf
sys.path.insert(0,'teste');sys.path.insert(0,'.')
import tela,pathlib
from scipy.signal import fftconvolve
P=pathlib.Path('musicas/do-i-wanna-know');sr=44100;rng=np.random.default_rng(3)
N=json.load(open(P/'guitar_2.json',encoding='utf-8'))['notas'];g={}
for n in N:g.setdefault(n['t'],[]).append(n)
G=[[t,max(n['d'] for n in v),tuple(n['n'] for n in v)] for t,v in sorted(g.items())]
R=[]
for t,d,n in G:
    if R and R[-1][2]==n and t-R[-1][3]<.15: R[-1][1]=d;R[-1][3]=t;R[-1][4]+=1
    else:R.append([t,d,n,t,1])
print('trechos rapidos:',[(round(a[0],1),round(a[1],1),a[4]) for a in R if a[4]>5])
def som(ev):
    y=np.zeros(sr*200)
    for t,d,ns in ev:
        if t>195:break
        d=max(.1,min(d-t,5));x=np.arange(int(d*sr))/sr;a=int(t*sr)
        for n in ns:
            f=440*2**((n-69)/12);s=sum(np.sin(2*np.pi*f*h*x+rng.uniform(0,6))*np.exp(-x*(.5+.4*h))/h for h in range(1,9))*np.minimum(1,x/.003)*np.minimum(1,(d-x)/.02);y[a:a+len(s)]+=.12*s
    return y
r=np.arange(sr)/sr;h=rng.normal(size=sr)*np.exp(-r*6);h/=np.sqrt((h**2).sum())
q=np.arange(sr*200)/sr
for nome,ev in(('palheta',G),('segura',[x[:3] for x in R])):
    y=.15*np.tanh(3*som(ev)*(1-.5*(.5+.5*np.sin(2*np.pi*8.5*q)))/.12);y=y+.2*fftconvolve(y,h)[:len(y)]
    sf.write(P/f'fx_j_{nome}.wav',y.astype(np.float32),sr);tela.mp3(P,f'fx_j_{nome}')
