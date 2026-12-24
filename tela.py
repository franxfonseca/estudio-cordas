"""Grava na pasta da musica o que o app usa: <instrumento>.json e os 3 audios (bass, guitar e resto .mp3)"""
import json, subprocess
import imageio_ffmpeg, soundfile as sf

def mp3(pasta, nome):
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-v", "error", "-i", str(pasta / f"{nome}.wav"), "-b:a", "128k", str(pasta / f"{nome}.mp3")], check=True)

def tres_audios(pasta):
    """Baixo, guitarra e o resto: o jogo soma os tres. Ocupa metade de ter instrumento + musica sem ele para cada um."""
    sem_baixo, sr = sf.read(pasta / "sem_bass.wav", dtype="float32")
    guitarra, _ = sf.read(pasta / "guitar.wav", dtype="float32")
    sf.write(pasta / "resto.wav", sem_baixo - guitarra, sr, subtype="FLOAT")
    for nome in ("bass", "guitar", "resto"): mp3(pasta, nome)
    (pasta / "resto.wav").unlink()

def montar(pasta, nome, notas, cordas, instrumento="bass", sufixo="", extra=None, audio=True):
    if audio:
        tres_audios(pasta)
        for velho in [*(pasta / "vel").glob(f"{instrumento}_*.mp3"), *(pasta / "vel").glob(f"sem_{instrumento}_*.mp3")]: velho.unlink()   # versoes lentas do audio antigo
    destino = pasta / f"{instrumento}{sufixo}.json"
    destino.write_text(json.dumps({"nome": nome, "cordas": cordas, "notas": notas, "inst": instrumento, **(extra or {})}), encoding="utf-8")
    return destino
