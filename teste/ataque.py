import json, sys, librosa, numpy as np
D='musicas/do-i-wanna-know'
F={}
for inst in ('guitar','bass'):
    y,sr=librosa.load(f'{D}/{inst}.wav',sr=22050)
    e=librosa.onset.onset_strength(y=y,sr=sr,hop_length=128,n_fft=1024,center=True); F[inst]=e/e.mean()
def pont(inst,ts): return np.interp(ts*22050/128,np.arange(len(F[inst])),F[inst]).mean()
tabs={i:np.array(sorted({n['t'] for n in json.load(open(f'{D}/f{k}.json',encoding='utf-8'))['notas']})) for i,k in (('guitar',0),('bass',2))}
# reta comum m*t+c: procura fina, cada instrumento sozinho, mostra os melhores
for inst,a in tabs.items():
    r=[(pont(inst,m*a+c),m,c) for m in np.arange(1.030,1.0421,.0001) for c in np.arange(.3,1.4,.01)]
    r.sort(reverse=True); print(inst,'melhor reta:',[(round(float(s),2),round(float(m),4),round(float(c),2)) for s,m,c in r[:4]],'media de todas',round(float(np.mean([x[0] for x in r])),2))
    s,m,c=r[0]
    for t0 in range(0,250,25):
        w=a[(a>=t0)&(a<t0+25)]
        if len(w)>4:
            d=np.arange(-.4,.41,.01); v=[pont(inst,m*w+c+x) for x in d]; print(f'   {t0:3d}s n={len(w):3d} melhor ajuste local {d[int(np.argmax(v))]:+.2f}s ({max(v):.1f} vs {v[40]:.1f})')
    h=open(f'{D}/jogar_{inst}.html',encoding='utf-8').read(); b=np.array(sorted({n['t'] for n in json.JSONDecoder().raw_decode(h[h.index('const D=')+8:])[0]['notas']}))
    print('   arquivo atual:',round(float(pont(inst,b)),2))
