# Gera sint_bass, sint_guitar e sint_guitar_2.mp3 (instrumento limpo, sem sujeira da gravacao) na pasta da Do I Wanna Know, para o teste/ouvir.mjs. Apagar depois
import json, sys, numpy as np, soundfile as sf, pathlib
sys.path.insert(0,'.'); import tela
P=pathlib.Path('musicas/do-i-wanna-know'); sr=44100; rng=np.random.default_rng(1)
for i in ('bass','guitar','guitar_2'):
    ns=json.load(open(P/f'{i}.json',encoding='utf-8'))['notas']; y=np.zeros(sr*270,np.float32)
    for n in ns:  # Karplus-Strong simplificado: harmonicos que decaem
        d=max(.12,min(n['d']-n['t'],3)); t=np.arange(int(d*sr))/sr; f=440*2**((n['n']-69)/12)
        s=sum(np.sin(2*np.pi*f*h*t+rng.uniform(0,6))*np.exp(-t*(1+.8*h))/h for h in range(1,9))
        s*=np.minimum(1,t/.003)*np.minimum(1,(d-t)/.02); a=int(n['t']*sr); y[a:a+len(s)]+=.12*s
    sf.write(P/f'sint_{i}.wav',y,sr); tela.mp3(P,f'sint_{i}'); (P/(f'sint_{i}'+'.wav')).unlink()

y=np.zeros(sr*270,np.float32)
for ini,f in ((90.0,130.8),(91.2,98.0)):
    t=np.arange(int(3*sr))/sr; y[int(ini*sr):int(ini*sr)+len(t)]=(.12*sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(.3+.3*h))/h for h in range(1,9))*np.minimum(1,t/.003)) if f>100 else y[int(ini*sr):int(ini*sr)+len(t)]*(t<0)+.12*sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(.3+.3*h))/h for h in range(1,9))
sf.write(P/'sint_segurada.wav',y,sr); tela.mp3(P,'sint_segurada'); (P/('sint_segurada'+'.wav')).unlink()
