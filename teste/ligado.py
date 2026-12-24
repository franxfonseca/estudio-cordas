"""Instrumento sintetico em que hammer/pull/slide nao tem palhetada: a corda segue soando e so a altura muda."""
import json,numpy as np,soundfile as sf,pathlib,sys
sys.path.insert(0,'.');import tela
P=pathlib.Path('musicas/do-i-wanna-know');sr=44100
for i in('guitar','bass'):
    N=json.load(open(P/f'{i}.json',encoding='utf-8'))['notas'];y=np.zeros(sr*130);F=[];u={}
    for n in N:
        if n.get('l') in('h','p','s') and n['c'] in u: u[n['c']].append(n)
        else: u[n['c']]=[n];F.append(u[n['c']])
    for f in F:
        t0,t1=f[0]['t'],f[-1]['d']
        if t1>125:continue
        x=np.arange(int((t1-t0)*sr))/sr;m=np.full(len(x),float(f[0]['n']))
        for n in f[1:]:
            d=.12 if n['l']=='s' else .004;a=n['t']-t0;m+=(n['n']-n['de']-(f[0]['n']-f[0]['f'])-(m-(f[0]['n']-f[0]['f']))+n['de'])*np.clip((x-a+d)/d,0,1)
        w=2*np.pi*np.cumsum(440*2**((m-69)/12))/sr
        s=sum(np.sin(w*h)*np.exp(-x*(.5+.4*h))/h for h in range(1,9))*np.minimum(1,x/.003)*np.minimum(1,(x[-1]-x)/.02);k=int(t0*sr);y[k:k+len(s)]+=.12*s
    sf.write(P/f'lig_{i}.wav',y.astype(np.float32),sr);tela.mp3(P,f'lig_{i}')
