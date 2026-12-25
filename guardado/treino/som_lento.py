"""Treino: gera e guarda os audios lentos (musicas/<musica>/vel). Estava no servidor.py, na rota /api/som?pasta=&nome=&v=50"""
import re, subprocess, threading
from pathlib import Path
import imageio_ffmpeg
RAIZ = Path(__file__).parent.resolve()
VELOCIDADES = {"50", "60", "70", "80", "90"}
trava = threading.Lock()
travas = {}

def som_lento(pasta, nome, v):
    """Desacelera sem mudar o tom; guarda pronto para a proxima vez."""
    p = RAIZ / "musicas" / pasta
    origem, destino = p / f"{nome}.wav", p / "vel" / f"{nome}_{v}.mp3"
    if v not in VELOCIDADES or not re.fullmatch(r"[\w-]+", pasta) or not re.fullmatch(r"\w+", nome) or not origem.is_file(): return None
    with trava: t = travas.setdefault(destino, threading.Lock())
    with t:
        if not destino.exists():
            destino.parent.mkdir(exist_ok=True)
            tmp = destino.with_suffix(".tmp")
            subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-v", "error", "-i", str(origem), "-af", f"rubberband=tempo={int(v)/100}", "-b:a", "192k", "-f", "mp3", str(tmp)],
                           check=True, stdin=subprocess.DEVNULL, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
            tmp.replace(destino)
    return destino.read_bytes()
