import json,re,sys,numpy as np
sys.path.insert(0,'.')
from alinhar import alinhar
h=open('teste/ht/jogar.html',encoding='utf-8').read()
ref=json.JSONDecoder().raw_decode(h[h.index('const D=')+8:])[0]['notas']
casos={'igual':lambda t:t,'atrasada 2s':lambda t:t+2,'andamento 7% lento':lambda t:t*1.07,'andamento oscilando':lambda t:t*.96+.5*np.sin(t/8)+1}
for nome,f in casos.items():
    tab=[{**n,'t':max(0,f(n['t'])),'d':max(.05,f(n['d']))} for n in ref]
    s,c,_=alinhar(tab,'teste/ht/bass.wav')
    e=np.array([abs(a['t']-b['t']) for a,b in zip(s,ref)]);a=np.array([abs(x['t']-b['t']) for x,b in zip(tab,ref)])
    print(f"{nome:20} erro antes {np.median(a)*1000:5.0f} ms | depois {np.median(e)*1000:4.0f} ms, dentro de 100 ms: {100*(e<.1).mean():.0f}%, custo {c:.3f}",flush=True)
