"""Grava na pasta da musica o que o app usa: <instrumento>.json, .mp3 e sem_<instrumento>.mp3"""
import json, subprocess
import imageio_ffmpeg

def mp3(pasta, nome):
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-v", "error", "-i", str(pasta / f"{nome}.wav"), "-b:a", "192k", str(pasta / f"{nome}.mp3")], check=True)

def montar(pasta, nome, notas, cordas, instrumento="bass", sufixo="", extra=None, audio=True):
    if audio:
        mp3(pasta, instrumento); mp3(pasta, f"sem_{instrumento}")
        for velho in [*(pasta / "vel").glob(f"{instrumento}_*.mp3"), *(pasta / "vel").glob(f"sem_{instrumento}_*.mp3")]: velho.unlink()   # versoes lentas do audio antigo
    destino = pasta / f"{instrumento}{sufixo}.json"
    destino.write_text(json.dumps({"nome": nome, "cordas": cordas, "notas": notas, "inst": instrumento, **(extra or {})}), encoding="utf-8")
    return destino
