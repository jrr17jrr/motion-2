"""Validates out/SportCar_ComoChegar_Final.mp4 against the original pre-edit.
Needs numpy (PYTHONPATH=.cache/python-v3) and .cache/sc/{tiny.npy,voice48k.wav}."""
import glob, shutil, subprocess, sys, wave
from pathlib import Path
import numpy as np
from PIL import Image
R = Path(__file__).resolve().parents[1]; B = R / 'node_modules/@remotion/compositor-win32-x64-msvc'
F = str(R / 'out/SportCar_ComoChegar_Final.mp4'); T = R / '.cache/sc/fin'
shutil.rmtree(T, ignore_errors=True); T.mkdir(parents=True)
print(subprocess.run([B/'ffprobe.exe', '-v', 'error', '-show_entries', 'stream=codec_name,profile,width,height,pix_fmt,color_space,r_frame_rate,avg_frame_rate,nb_frames,duration,sample_rate,bit_rate', '-of', 'compact', F], capture_output=True, text=True).stdout)
a = subprocess.Popen([B/'ffmpeg.exe', '-v', 'error', '-y', '-i', F, '-vn', '-ar', '48000', '-ac', '2', str(T/'a.wav')])
l = subprocess.Popen([B/'ffmpeg.exe', '-hide_banner', '-nostats', '-i', F, '-vn', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], stderr=subprocess.PIPE, text=True)
subprocess.run([B/'ffmpeg.exe', '-v', 'error', '-i', F, '-vf', 'scale=108:192', str(T/'%05d.png')], check=True)
a.wait(); print([x.strip() for x in l.communicate()[1].splitlines() if 'input_' in x])
V = np.stack([np.asarray(Image.open(p).convert('RGB')) for p in sorted(glob.glob(str(T/'*.png')))]).astype(np.int16)
O = np.load(R/'.cache/sc/tiny.npy').astype(np.int16); n = len(O)
np.save(R/'.cache/sc/fin.npy', V.astype(np.uint8))
print('frames', len(V), 'source', n, '| black inside video', [i for i in range(n) if V[i].mean() < 8], '| first logo frames mean', V[n:n+4].mean((1, 2, 3)).round(2))
# picture sync: best temporal offset per window, on frame-difference signatures (upper area: no captions)
sig = lambda X: np.abs(np.diff(X[:, 5:110].astype(float), axis=0)).mean((1, 2, 3))
s, o = sig(V[:n]), sig(O)
for x, y in [(60, 460), (470, 1070), (1075, 1637), (1640, 2025), (2030, 2800), (2815, 3250), (3260, 3990), (4000, 4120), (4135, 4640)]:
    c = {k: np.corrcoef(s[x:y], o[x+k:y+k])[0, 1] for k in range(-5, 6)}; k = max(c, key=c.get); print(f'  {x}-{y}: lag {k} frames r={c[k]:.3f}')
print('cut spikes', [(c, int(np.argmax(s[c-6:c+5])) + c - 5) for c in (463, 4130)])
fr = [i for i in range(1, n) if np.abs(V[i]-V[i-1]).max() == 0]; print('identical consecutive frames', len(fr), 'in source', sum(np.abs(O[i]-O[i-1]).max() == 0 for i in range(1, n)))
rd = lambda p: np.frombuffer((w := wave.open(str(p))).readframes(w.getnframes()), '<i2').reshape(-1, 2)[:, 0] / 32768
x, y = rd(T/'a.wav'), rd(R/'.cache/sc/voice48k.wav')
for t in (1, 9, 29, 47, 55, 73):
    p, q = x[t*48000:t*48000+96000], y[t*48000:t*48000+96000]
    c = np.fft.irfft(np.fft.rfft(p, 262144) * np.conj(np.fft.rfft(q, 262144))); k = int(np.argmax(c)); k -= 262144 if k > 131072 else 0
    print(f'  voice @{t}s lag {k/48:.2f} ms r={c[k]/np.sqrt((p**2).sum()*(q**2).sum()):.3f}')
print('clipped samples', int((np.abs(x) >= .999).sum()), 'duration', len(x)/48000)
