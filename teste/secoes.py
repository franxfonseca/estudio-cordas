import json,numpy as np,librosa
P='musicas/do-i-wanna-know/';d=json.load(open(P+'guitar.json',encoding='utf-8'));S=d['secoes'];print([(s['nome'],round(s['t'],1)) for s in S])
R={}
for n in('vocals','drums','bass','guitar'):
    y,sr=librosa.load(P+n+'.wav',sr=11025);R[n]=20*np.log10(librosa.feature.rms(y=y,frame_length=2205,hop_length=1102)[0]+1e-5)
c=60/85*4
v=R['vocals']>-38;t=np.arange(len(v))*1102/11025
ini=[];u=-9
for a,b in zip(t,v):
    if b:
        if a-u>1.5:ini.append([round(a,1),0])
        u=a;ini[-1][1]=round(a,1)
print('voz:',ini)
for i in range(0,94):
    a=S[0]['t']+i*c;m=(t>=a)&(t<a+c)
    if m.any():print(i+1,round(a,1),*[f"{n[0]}{R[n][m].mean():.0f}" for n in R],next((s['nome'] for s in S if abs(s['t']-a)<1),''),sep=' ',end=' | ' if i%3<2 else '\n')
