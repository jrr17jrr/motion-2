"""Validates a final Sport Car MP4 against its pre-edit: verify-sportcar.py [comochegar|volvo]
Needs numpy (PYTHONPATH=.cache/python-v3) and the edit's .cache folder ({tiny.npy,voice48k.wav})."""
import glob, shutil, subprocess, sys, wave
from pathlib import Path
import numpy as np
from PIL import Image
R = Path(__file__).resolve().parents[1]; B = R / 'node_modules/@remotion/compositor-win32-x64-msvc'
EDITS = {
    'comochegar': ('SportCar_ComoChegar_Final.mp4', 'sc', [(60, 460), (470, 1070), (1075, 1637), (1640, 2025), (2030, 2800), (2815, 3250), (3260, 3990), (4000, 4120), (4135, 4640)], (463, 4130), (1, 9, 29, 47, 55, 73)),
    'volvo': ('SportCar_Volvo_Final.mp4', 'volvo', [(15, 390), (425, 600), (625, 712), (740, 930), (960, 1130), (1160, 1278), (1305, 1525), (1550, 1670), (1700, 2095)], (400, 604, 716, 938, 1139, 1283, 1529, 1675), (3, 8, 11, 21, 23, 29, 32.5)),
}
NAME, DIR, WINDOWS, CUTS, VOICE = EDITS[sys.argv[1] if len(sys.argv) > 1 else 'comochegar']
C = R / '.cache' / DIR; F = str(R / 'out' / NAME); T = C / 'fin'
shutil.rmtree(T, ignore_errors=True); T.mkdir(parents=True)
print(subprocess.run([B/'ffprobe.exe', '-v', 'error', '-show_entries', 'stream=codec_name,profile,width,height,pix_fmt,color_space,r_frame_rate,avg_frame_rate,nb_frames,duration,sample_rate,bit_rate', '-of', 'compact', F], capture_output=True, text=True).stdout)
a = subprocess.Popen([B/'ffmpeg.exe', '-v', 'error', '-y', '-i', F, '-vn', '-ar', '48000', '-ac', '2', str(T/'a.wav')])
l = subprocess.Popen([B/'ffmpeg.exe', '-hide_banner', '-nostats', '-i', F, '-vn', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], stderr=subprocess.PIPE, text=True)
subprocess.run([B/'ffmpeg.exe', '-v', 'error', '-i', F, '-vf', 'scale=108:192', str(T/'%05d.png')], check=True)
a.wait(); print([x.strip() for x in l.communicate()[1].splitlines() if 'input_' in x])
V = np.stack([np.asarray(Image.open(p).convert('RGB')) for p in sorted(glob.glob(str(T/'*.png')))]).astype(np.int16)
O = np.load(C/'tiny.npy').astype(np.int16); n = len(O)
np.save(C/'fin.npy', V.astype(np.uint8))
print('frames', len(V), 'source', n, '| black inside video', [i for i in range(n) if V[i].mean() < 8], 'in source', [i for i in range(n) if O[i].mean() < 8], '| first logo frames mean', V[n:n+4].mean((1, 2, 3)).round(2))
# picture sync: which source frame does each output frame show? Best match over offset and zoom,
# on the picture above the captions (robust to static shots, where frame differences are too weak).
def sample(img, z):
    im = Image.fromarray(img.astype(np.uint8)).convert('L')
    return np.stack([np.asarray(im.transform((108, 192), Image.AFFINE, (z, 0, 54 - 54 * z, 0, z, cy - cy * z), Image.BICUBIC), float)[15:105, 12:96].ravel() for cy in (55, 67, 86, 92, 106)])
G = O.mean(3)[:, 15:105, 12:96].reshape(n, -1); G = G - G.mean(1, keepdims=True); G /= np.linalg.norm(G, axis=1, keepdims=True) + 1e-9
for x, y in WINDOWS:
    tot = np.zeros(9); cnt = 0
    for i in np.linspace(max(x, 5), min(y, n - 6), 24).astype(int):
        P = np.concatenate([sample(V[i], z) for z in np.arange(1, 1.115, .01)]); P = P - P.mean(1, keepdims=True); P /= np.linalg.norm(P, axis=1, keepdims=True) + 1e-9
        tot += (P @ G[i-4:i+5].T).max(0); cnt += 1
    k = int(np.argmax(tot)) - 4; print(f'  {x}-{y}: lag {k} frames, match {tot.max()/cnt:.3f} (lag+-2: {tot[2]/cnt:.3f}/{tot[6]/cnt:.3f})')
s = np.abs(np.diff(V[:n, 5:110].astype(float), axis=0)).mean((1, 2, 3))
print('cut spikes', [(c, int(np.argmax(s[c-6:c+5])) + c - 5) for c in CUTS])
fr = [i for i in range(1, n) if np.abs(V[i]-V[i-1]).max() == 0]; print('identical consecutive frames', len(fr), 'in source', sum(np.abs(O[i]-O[i-1]).max() == 0 for i in range(1, n)))
rd = lambda p: np.frombuffer((w := wave.open(str(p))).readframes(w.getnframes()), '<i2').reshape(-1, 2)[:, 0] / 32768
x, y = rd(T/'a.wav'), rd(C/'voice48k.wav')
for t in VOICE:
    p, q = x[int(t*48000):int(t*48000)+96000], y[int(t*48000):int(t*48000)+96000]
    c = np.fft.irfft(np.fft.rfft(p, 262144) * np.conj(np.fft.rfft(q, 262144))); k = int(np.argmax(c)); k -= 262144 if k > 131072 else 0
    print(f'  voice @{t}s lag {k/48:.2f} ms r={c[k]/np.sqrt((p**2).sum()*(q**2).sum()):.3f}')
print('clipped samples', int((np.abs(x) >= .999).sum()), 'duration', len(x)/48000)
