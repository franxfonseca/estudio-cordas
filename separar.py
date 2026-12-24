"""Separa uma musica em instrumentos e gera a versao sem baixo / sem guitarra.
Uso: python separar.py musica.mp3 pasta_saida [modelo] [inicio_s] [duracao_s] [threads]"""
import sys, time
from pathlib import Path
import librosa, numpy as np, soundfile as sf, torch
from demucs.apply import apply_model
from demucs.pretrained import get_model

musica, saida = Path(sys.argv[1]), Path(sys.argv[2])
modelo = sys.argv[3] if len(sys.argv) > 3 else "htdemucs_6s"
inicio = float(sys.argv[4]) if len(sys.argv) > 4 else 0
duracao = float(sys.argv[5]) if len(sys.argv) > 5 else None
torch.set_num_threads(int(sys.argv[6]) if len(sys.argv) > 6 else 6)

m = get_model(modelo).eval()
y, _ = librosa.load(musica, sr=m.samplerate, mono=False, offset=inicio, duration=duracao)
y = np.stack([y, y]) if y.ndim == 1 else y
x = torch.from_numpy(y).float()
media, desvio = x.mean(), x.std() + 1e-8
t = time.time()
with torch.no_grad():
    partes = apply_model(m, ((x - media) / desvio)[None], overlap=0.1)[0] * desvio + media
print(f"{modelo}: {x.shape[1]/m.samplerate:.0f}s de musica em {time.time()-t:.0f}s")

saida.mkdir(parents=True, exist_ok=True)
def gravar(nome, audio):
    sf.write(saida / f"{nome}.wav", audio.T, m.samplerate, subtype="PCM_16")
db = lambda a: 20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)
gravar("original", y)
for nome, parte in zip(m.sources, partes.numpy()):
    gravar(nome, parte)
    linha = f"  {nome:7} {db(parte):6.1f} dB"
    if nome in ("bass", "guitar"):
        sem = y - parte
        gravar("sem_" + nome, sem)
        linha += f" | sem_{nome}: {db(sem):.1f} dB"
    print(linha)
print(f"  original {db(y):.1f} dB")
