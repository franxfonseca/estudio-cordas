"""O jogo distingue acorde de nota solta? Compara a regra antiga e a nova no audio separado das musicas e em cordas sinteticas."""
import json, os, sys, subprocess, numpy as np
from pathlib import Path
SR=48000; N=8192; J=np.blackman(N); H=[12,19,24,28,31]
def le(p):
    import soundfile as sf, librosa
    x,r=sf.read(p,dtype='float32'); x=x.mean(1) if x.ndim>1 else x
    return librosa.resample(x,orig_sr=r,target_sr=SR) if r!=SR else x
def espectro(x): return 20*np.log10(np.abs(np.fft.rfft(x*J))/N+1e-9)
def pico(b,m):
    k=440*2**((m-69)/12)*N/SR; i=int(np.floor(k-1)); return b[max(0,i):int(np.floor(k+1.5))+1].max()
def tem(b,m,topo): p=pico(b,m); return p>topo-32 and p>pico(b,m-1)+2 and p>pico(b,m+1)+2
def antiga(b,ns):
    topo=b[4:900].max(); return sum(any(tem(b,n+o,topo) for o in (0,12)) for n in ns)>=np.ceil(len(ns)*.6)
# nova: cada nota tem de mostrar um harmonico que so ela tem no acorde
P=[12*np.log2(k) for k in range(1,15)]; USA=int(os.environ.get('USA',4)) # harmonicos do acorde a evitar; e quantos de cada nota procurar
AGUDA=int(os.environ.get('AGUDA',52)); VIZ=float(os.environ.get('VIZ',2))
def proprios(ns): return [q for n in ns if (q:=[n+h for h in P[:USA if n<AGUDA else 2] if not any(abs(n+h-m-x)<.7 for m in ns if m!=n for x in P)])]
def acha(b,m,topo,ns):
    k=440*2**((m-69)/12)*N/SR; i0=int(round(k)); i=max(range(i0-2,i0+3),key=lambda j:b[j]); v=b[i]
    if v<topo-CORTE or v<b[i-1] or v<b[i+1]: return False
    d=(b[i-1]-b[i+1])/(2*(b[i-1]-2*v+b[i+1]) or 1); f=(i+d)*SR/N
    if abs(12*np.log2(f/440)+69-m)>=.5 or v<=max(b[i-4],b[i+4])+5: return False
    # vizinha de meio tom mais forte = casa errada (so onde a analise separa os dois)
    return k*.0595<3 or all(v>pico(b,m+d)+VIZ or any(abs(m+d-n-x)<.4 for n in ns for x in P) for d in (-1,1))
CORTE=int(os.environ.get('CORTE',36))
def nova(b,ns):
    topo=b[4:900].max(); q=proprios(ns); ok=sum(any(acha(b,m,topo,ns) for m in l) for l in q)
    return bool(ok>=(len(q) if len(q)<3 else np.ceil(len(q)*.6)))
def corda(m,s=.6,brilho=.5,semente=1):
    r=np.random.default_rng(semente); f=440*2**((m-69)/12); t=np.arange(int(SR*s))/SR; pos=.18
    return sum(np.sin(np.pi*k*pos)/k**(1+brilho)*np.sin(2*np.pi*f*k*t+r.random()*6)*np.exp(-t*(1.2+k*.5)) for k in range(1,25) if f*k<9000)
PARTE=sys.argv[1] if len(sys.argv)>1 else 'tudo'
if PARTE!='musicas': print('SINTETICO (deve ser: so a grave False, completo True)')
for nome,ns in ({} if PARTE=='musicas' else {'power A5':[45,52],'power A5 c/ oitava':[45,52,57],'power E5':[40,47],'power G5':[43,50],'power D5':[50,57],'C aberto':[48,52,55,60,64],'Em':[40,47,52,55,59,64],'Am':[45,52,57,60,64]}).items():
    f=lambda q,br:espectro(sum(corda(n,brilho=br,semente=n) for n in q)[2000:2000+N])
    r=lambda q:[int(sum(R(f(q,b),ns) for b in (0,.3,.6,1))) for R in (antiga,nova)]
    print(f'{nome:20} so a grave antiga/nova {r(ns[:1])}  completo {r(ns)}  uma casa acima {r([n+1 for n in ns])}  de 4 timbres')
if PARTE!='musicas':
    # um musico so: acordes que existem nas tabs, cordas desafinadas ate 8 cents, volume desigual, limpo e com drive
    todos=sorted({tuple(sorted({n['n'] for n in x})) for q in Path('musicas').glob('*/guitar*.json') for x in [[m for m in json.loads(q.read_text('utf8'))['notas'] if abs(m['t']-t)<.03 and not m.get('x')] for t in {round(n['t'],2) for n in json.loads(q.read_text('utf8'))['notas'][::9]}] if len({n['n'] for n in x})>1})
    r=np.random.default_rng(3); todos=[todos[i] for i in r.permutation(len(todos))[:70]]
    def toca(q,drive):
        x=sum(corda(n+r.uniform(-.08,.08),s=.3,brilho=r.uniform(0,.8),semente=n)*10**(r.uniform(-7,0)/20) for n in q); x=np.tanh(x/np.abs(x).max()*drive) if drive else x; x=x+r.normal(0,np.abs(x).max()*.002,len(x)); return espectro(x[1500:1500+N])
    for drive in (0,4,12):
        c={k:[0,0] for k in ('completo','so a grave','uma casa acima','uma casa abaixo')}
        for ns in todos:
            for k,q in (('completo',ns),('so a grave',ns[:1]),('uma casa acima',[n+1 for n in ns]),('uma casa abaixo',[n-1 for n in ns])):
                b=toca(q,drive)
                for j,R in enumerate((antiga,nova)): c[k][j]+=bool(R(b,list(ns)))
        print(f'TABS, drive {drive:2}:  '+'   '.join(f'{k} {100*a//len(todos)}% -> {100*b//len(todos)}%' for k,(a,b) in c.items()))
if PARTE!='sintetico': print('MUSICAS (acordes reais reconhecidos)')
for p in ([] if PARTE=='sintetico' else sorted(Path('musicas').iterdir())):
    if len(sys.argv)>2 and (sum(map(ord,p.name))%3)!=int(sys.argv[2]): continue
    for arq in sorted(p.glob('guitar*.json')):
        d=json.loads(arq.read_text('utf8')); g=[]
        for n in d.get('notas',[]):
            if g and n['t']-g[-1][0]['t']<.03: g[-1].append(n)
            else: g.append([n])
        g=[x for x in g if len({n['n'] for n in x if not n.get('x')})>1]
        if len(g)<20: continue
        a=le(p/'guitar.mp3')
        g=g[::max(1,len(g)//150)]; c=[0,0]; e=[0,0]; tot=0
        for x in g:
            ns=sorted({n['n'] for n in x if not n.get('x')}); i=int((x[0]['t']+.05)*SR); bs=[espectro(a[i+d:i+d+N]) for d in (0,2400,4800) if i+d+N<len(a)]
            if not bs: continue
            tot+=1
            for k,R in enumerate((antiga,nova)): c[k]+=any(R(b,ns) for b in bs); e[k]+=any(R(b,[n+1 for n in ns]) for b in bs)
        print(f'{p.name:28}{arq.stem:10} {tot:4} acordes  antiga {100*c[0]//tot}%  nova {100*c[1]//tot}%   aceita uma casa acima: antiga {100*e[0]//tot}% nova {100*e[1]//tot}%')
