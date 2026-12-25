"""Retorno: passa o som do instrumento direto para a saida, sem o navegador no meio (menos atraso). O servidor.py abre e fecha.
Uso: python retorno.py "<entrada>" "<saida ou vazio>" <volume>   Le volumes novos na entrada padrao e termina quando ela fecha; escreve o estado em JSON."""
import json, os, sys, threading, time
import numpy as np, sounddevice as sd

def diz(**x): print(json.dumps(x), flush=True)
def aparelho(rotulo, lado):
    """O navegador mostra o nome do Windows com enfeites em volta ("Padrao - ...", "(08bb:2902)")"""
    api = next(a for a in sd.query_hostapis() if "WASAPI" in a["name"])
    if not rotulo: i = api[f"default_{lado}_device"]; return i, sd.query_devices(i)
    serve = [(i, d) for i in api["devices"] if (d := sd.query_devices(i))[f"max_{lado}_channels"] and d["name"].strip() in rotulo]
    if not serve: raise RuntimeError("nao achei " + rotulo)
    return max(serve, key=lambda x: len(x[1]["name"]))

class Retorno:
    N = 1 << 15
    def __init__(s, entrada, saida, volume):
        s.anel = np.zeros(s.N, np.float32); s.w = 0; s.r = 0.0; s.toca = False; s.vol = volume; s.ganho = 0.0   # comeca do zero e sobe: sem estalo
        s.quando = 0.0; s.atraso = 0.0; s.pico = 0.0; s.estoura = 0.0; s.media = 0.0; s.faltas = 0
        (e, de), (o, do) = aparelho(entrada, "input"), aparelho(saida, "output"); s.fe, s.fs = de["default_samplerate"], do["default_samplerate"]
        s.alvo = .018 * s.fe   # som guardado entre a entrada e a saida; cresce se faltar
        s.streams = [sd.InputStream(device=e, samplerate=s.fe, channels=min(2, de["max_input_channels"]), latency="low", callback=s.entra), sd.OutputStream(device=o, samplerate=s.fs, channels=min(2, do["max_output_channels"]), latency="low", callback=s.sai)]
    def entra(s, x, n, t, _):
        s.anel[(s.w + np.arange(n)) % s.N] = x.mean(1); s.quando = t.inputBufferAdcTime + n / s.fe; s.w += n
    def sai(s, o, n, t, _):
        o[:] = 0; tem = s.w - s.r
        if not s.toca:
            if tem < s.alvo: return
            s.toca, s.r, s.media = True, s.w - s.alvo, s.alvo; tem = s.alvo
        # os relogios dos dois aparelhos nunca batem: anda ate 0,3% mais rapido ou devagar para o som guardado nao acabar nem acumular
        s.media += .02 * (tem - s.media); passo = s.fe / s.fs * (1 + float(np.clip((s.media - s.alvo) / s.alvo * .02, -.003, .003)))
        if tem < n * passo + 2 or tem > s.alvo + .06 * s.fe: s.toca = False; s.faltas += 1; s.alvo = min(s.alvo + .002 * s.fe, .04 * s.fe); s.ganho = 0.0; return
        p = s.r + np.arange(n) * passo; i = p.astype(np.int64); f = (p - i).astype(np.float32); y = s.anel[i % s.N] * (1 - f) + s.anel[(i + 1) % s.N] * f
        s.atraso = t.outputBufferDacTime - s.quando + tem / s.fe; s.r += n * passo
        g = s.ganho + float(np.clip(s.vol - s.ganho, -n / s.fs / .15, n / s.fs / .15)); y = y * np.linspace(s.ganho, g, n, dtype=np.float32); s.ganho = g
        s.pico = max(s.pico, float(np.abs(y).max())); s.estoura = s.estoura + n / s.fs if np.mean(np.abs(y) >= 1) > .15 else 0.0
        if s.estoura > .7: s.vol = s.ganho = 0.0; return   # apito de microfone com caixa de som
        o[:] = np.clip(y, -1, 1)[:, None]

def main():
    try:
        r = Retorno(sys.argv[1], sys.argv[2], float(sys.argv[3]))
        def ouve():
            for l in sys.stdin: r.vol = min(3.0, max(0.0, float(l)))
            os._exit(0)
        threading.Thread(target=ouve, daemon=True).start()
        for x in r.streams: x.start()
        antes = -1
        while True:
            time.sleep(.5)
            if r.estoura > .7: diz(erro="apito"); break
            if r.w == antes: diz(erro="o instrumento parou de mandar som"); break
            antes = r.w; diz(ms=round(r.atraso * 1000), pico=round(r.pico, 3), faltas=r.faltas); r.pico = 0.0
    except Exception as e: diz(erro=str(e)[:200])
    os._exit(0)
if __name__ == "__main__": main()
