"""Sport Car: original narration (static gain only) + quiet procedural SFX -> master.wav.
Needs numpy (PYTHONPATH=.cache/python-v3) and .cache/sc/voice48k.wav (PCM of PreEdicao.mov).
"""
import sys, wave
from pathlib import Path
import numpy as np
from numpy.lib.stride_tricks import sliding_window_view
R = Path(__file__).resolve().parents[1]; SR = 48000; EDIT = sys.argv[1] if len(sys.argv) > 1 else 'comochegar'
SRC, CACHE, WORK = {'comochegar': (4649, 'sc', 'sportcar-work'), 'volvo': (2102, 'volvo', 'sportcar-volvo-work')}[EDIT]
N = (SRC + 132) * SR // 60; END = round(SRC / 60, 3)
KIT = R / 'video/assets/pv/sfx-v2'; rng = np.random.default_rng(7)
VOICE_GAIN = {'comochegar': 12.0, 'volvo': 6.5}[EDIT]  # both land near -16.6 LUFS

def read(p):
    with wave.open(str(p)) as w:
        assert w.getframerate() == SR
        return np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, w.getnchannels()) / 32768
def write(p, a):
    with wave.open(str(p), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(a, -1, 1) * 32767).round().astype('<i2').tobytes())
norm = lambda a: a / np.abs(a).max()
def air(sec, peak_at, lo, hi, power=2.0):
    """Smooth stereo air whoosh: noise with a moving spectral band (overlap-add)."""
    n = int(sec * SR); out = np.zeros((n + 2048, 2)); win = np.hanning(2048); fr = np.fft.rfftfreq(2048, 1 / SR)
    for i in range(0, n, 512):
        u = i / n; e = (u / peak_at if u < peak_at else (1 - u) / (1 - peak_at)) ** power
        fc = lo * (hi / lo) ** np.sin(np.pi / 2 * min(1, u / peak_at))
        H = np.exp(-(np.log2(np.maximum(fr, 1) / fc) / .9) ** 2)
        for c in range(2): out[i:i+2048, c] += np.fft.irfft(np.fft.rfft(rng.normal(size=2048)) * H, 2048) * win * e
    return norm(out[:n])
def logo():
    u = np.arange(int(2.0 * SR)) / SR; o = np.zeros((len(u), 2))
    low = np.sin(2 * np.pi * (58 * u + 1.2 * (1 - np.exp(-u / .04)))) * (1 - np.exp(-u / .006)) * np.exp(-u / .28)
    for k, f in enumerate([392, 587.33, 783.99, 1174.66, 1567.98]):
        for c in range(2):
            o[:, c] += np.sin(2 * np.pi * f * (1 + (c - .5) * .0012) * u) * (1 - np.exp(-u / .025)) * np.exp(-u / (.75 - .09 * k)) * .5 / (1 + .5 * k)
    o += .8 * low[:, None]; o[-9600:] *= np.linspace(1, 0, 9600)[:, None]
    return norm(o)
kit = lambda n: norm(read(KIT / f'{n}.wav'))
cut, ramp, rel = air(.62, .55, 350, 3600), air(1.3, .5, 220, 1700), air(1.0, .35, 1500, 280)
pop, spark = kit('title-pop'), kit('bonus-sparkle')
# clip, time of its peak/onset, offset of that peak inside the clip, gain dB
if EDIT == 'comochegar':
    E = [('cut-whoosh', cut, 463/60, .34, -9), ('cut-whoosh', cut, 3996/60, .34, -9), ('cut-whoosh', cut, 4130/60, .34, -10)]
    E += [('ramp-in', ramp, a/60, .6, -14) for a in (1075, 2029, 2942, 3530)]
    E += [('ramp-out', rel, a/60, .35, -18) for a in (1637, 2810, 3252)]
    E += [('word-pop', pop, t, .003, g) for t, g in [(3.22, -20), (5.72, -20), (6.52, -18), (10.54, -18), (13.6, -19), (15.5, -19), (16.78, -20), (29.47, -19), (32.92, -20), (48.4, -19), (57.42, -18), (69.54, -20), (74.3, -19)]]
    E += [('sparkle', spark, 76.32, 0, -18)]
else:
    E = [('cut-whoosh', cut, f/60, .34, g) for f, g in [(400, -9), (604, -12), (716, -12), (938, -11), (1139, -9), (1283, -12), (1529, -11), (1675, -10)]]
    E += [('ramp-in', ramp, 806/60, .6, -14), ('ramp-out', rel, 1345/60, .35, -19)]
    E += [('word-pop', pop, t, .003, g) for t, g in [(5.61, -20), (8.66, -19), (9.06, -20), (9.98, -20), (11.26, -18), (21.5, -19), (23.28, -20), (30.82, -19), (32.1, -18), (33.88, -20)]]
    E += [('sparkle', spark, 24.31, 0, -18)]
E += [('logo-air', ramp, END + .3, .6, -20), ('logo', logo(), END + .12, 0, -10)]
v = read(R / '.cache' / CACHE / 'voice48k.wav'); voice = np.zeros((N, 2)); m = min(N, len(v)); voice[:m] = v[:m]
voice *= 10 ** (VOICE_GAIN / 20)
sfx = np.zeros((N, 2))
for name, c, t, off, g in E:
    i = max(0, round((t - off) * SR)); j = min(N, i + len(c)); sfx[i:j] += c[:j-i] * 10 ** (g / 20)
mix = voice + sfx
# look-ahead peak limiter, ceiling -1.5 dBFS
C = 10 ** (-1.5/20); L = 240
need = np.minimum(1, C / np.maximum(np.abs(mix).max(1), 1e-9))
la = sliding_window_view(np.r_[need, np.ones(L)], L + 1).min(1); g = np.empty(N); cur = 1.; rl = np.exp(-1/(.08*SR))
for k, x in enumerate(la.tolist()):
    cur = x if x < cur else min(x, 1 - (1 - cur) * rl); g[k] = cur
out = mix * g[:, None]; W = R / 'video' / WORK
write(W / 'master.wav', out); write(R / '.cache' / CACHE / 'sfx-stem.wav', sfx); write(R / '.cache' / CACHE / 'voice-stem.wav', voice)
db = lambda a: round(float(20*np.log10(np.sqrt((a**2).mean())+1e-9)), 1)
print('peak', round(20*np.log10(np.abs(out).max()), 2), 'max GR', round(20*np.log10(g.min()), 2), 'ms limited', round((g < .99).sum()/48))
for name, c, t, off, gg in E:
    i = int((t-.1)*SR); j = i + int(.3*SR); print(f'{name:11s}{t:7.2f}s sfx {db(sfx[i:j]):6} voice {db(voice[i:j]):6}')
