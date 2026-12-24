import glob, os, librosa, numpy as np, torch
from demucs.apply import apply_model
from demucs.pretrained import get_model
torch.set_num_threads(4)
m = get_model("htdemucs").eval()
db = lambda a: 20*np.log10(np.sqrt((a**2).mean())+1e-9)
for f in sorted(glob.glob(os.path.expanduser("~/Music/grava*/*"))):
    if "DARK" in f or "-001" in f: continue
    y,_ = librosa.load(f, sr=44100, mono=False, offset=35, duration=7)
    x = torch.from_numpy(y).float(); s = x.std()+1e-8
    with torch.no_grad(): p = (apply_model(m,(x/s)[None],split=False)[0]*s).numpy()
    print(f"{os.path.basename(f):26} total {db(y):6.1f} | "+" ".join(f"{n} {db(q):6.1f}" for n,q in zip(m.sources,p)), flush=True)
