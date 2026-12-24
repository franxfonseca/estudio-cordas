import subprocess,urllib.request,time,librosa,numpy as np,io,imageio_ffmpeg
def carrega(b):
    r=subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-i','-','-f','f32le','-ac','1','-ar','22050','-'],input=b,capture_output=True).stdout
    return np.frombuffer(r,np.float32)
o=carrega(open('musicas/do-i-wanna-know/guitar.mp3','rb').read())
eo=librosa.onset.onset_strength(y=o,sr=22050,hop_length=128)
for v in (50,60,70,80,90):
    t=time.time();b=urllib.request.urlopen(f'http://localhost:7780/api/som?pasta=do-i-wanna-know&nome=guitar&v={v}').read();dt=time.time()-t
    l=carrega(b);el=librosa.onset.onset_strength(y=l,sr=22050,hop_length=128);res=[]
    for ini in (20,100,220):
        q=np.arange(ini,ini+20,.005);ref=np.interp(q*22050/128,np.arange(len(eo)),eo)
        sc=[np.corrcoef(ref,np.interp((q+d)/(v/100)*22050/128,np.arange(len(el)),el))[0,1] for d in np.arange(-.08,.08,.0025)]
        res.append(round(float(np.arange(-.08,.08,.0025)[int(np.argmax(sc))]*1000)))
    print(f'{v}%: gerou em {dt:.1f}s, duracao {len(l)/22050*v/100:.2f}s (orig {len(o)/22050:.2f}), desvio por trecho {res} ms')
