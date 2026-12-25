"""Transparent copy of logo/logoacai.png (original is only read). Needs numpy (PYTHONPATH=.cache/python-v3).
Every edge pixel is solved as C = a*F + (1-a)*B with F/B taken from its neighbourhood, so no pink halo is left."""
from pathlib import Path
import numpy as np
from PIL import Image
R = Path(__file__).resolve().parents[1]
C = np.asarray(Image.open(R / 'logo/logoacai.png').convert('RGB')).astype(float); H, W, _ = C.shape
P1, P2 = np.array([246, 3, 132.]), np.array([228, 2, 119.])  # the two pinks of the background
u = P2 - P1; u /= (u @ u) ** .5; d = C - P1; t = d @ u
L = ((P2 - P1) ** 2).sum() ** .5; t = np.clip(t, -14, L + 14)
dist = np.sqrt(((d - t[..., None] * u) ** 2).sum(-1))
bg = dist < 13; K = 4
def shift(a, dy, dx): return np.roll(np.roll(a, dy, 0), dx, 1)
off = sorted([(dy, dx) for dy in range(-K, K + 1) for dx in range(-K, K + 1)], key=lambda q: q[0] ** 2 + q[1] ** 2)
near = np.zeros_like(bg)
for q in off:
    if q[0] ** 2 + q[1] ** 2 <= 6: near |= shift(bg, *q)
fg = ~near & ~bg; edge = ~bg & ~fg
def nearest(mask):
    out = np.zeros_like(C); got = np.zeros_like(bg)
    for q in off:
        m = shift(mask, *q) & ~got; out[m] = shift(C, *q)[m]; got |= m
    return out, got
F, gf = nearest(fg); B, gb = nearest(bg)
D = F - B; a = ((C - B) * D).sum(-1) / np.maximum((D ** 2).sum(-1), 1)
alpha = np.where(fg, 1., np.where(edge & gf & gb, np.clip(a, 0, 1), 0.))
thin = edge & ~gf  # strokes thinner than the neighbourhood (white script, (R)): solve against white
w = 255 - B; aw = np.clip(((C - B) * w).sum(-1) / (w ** 2).sum(-1), 0, 1); alpha[thin & gb] = aw[thin & gb]; F[thin] = 255
fg[985:, :] = False  # the script line is pure white on pink: solve all of it against white
B[985:] = np.where(gb[985:, :, None], B[985:], (P1 + P2) / 2); w = 255 - B; a = ((C - B) * w).sum(-1) / (w ** 2).sum(-1)
tail = np.zeros_like(bg); tail[985:] = (C[985:, :, 1] > 30) & ~((C[985:, :, 2] < 110) & (C[985:, :, 0] > 225)); tail[985:990] = False
keep = alpha[985:990].copy(), F[985:990].copy(); alpha[985:] = np.where(tail[985:], np.clip(a[985:], 0, 1), 0); F[985:] = 255
alpha[985:990] = keep[0]; F[985:990] = np.where(keep[0][..., None] > .99, C[985:990], keep[1])
speck = (F[..., 0] > 200) & (F[..., 1] < 70) & (F[..., 2] > 70); alpha[speck] = 0  # leftovers in the background's own pink
rgb = np.where(fg[..., None], C, F)
S = 2; pm = [Image.fromarray((x).astype(np.float32)).resize((W * S, H * S), Image.LANCZOS) for x in [*(rgb * alpha[..., None]).transpose(2, 0, 1), alpha]]
A = np.clip(np.asarray(pm[3]), 0, 1); RGB = np.stack([np.asarray(x) for x in pm[:3]], -1) / np.maximum(A, 1e-3)[..., None]
A[A < .02] = 0
out = np.dstack([np.clip(RGB, 0, 255), A * 255]).round().astype(np.uint8)
ys, xs = np.where(A > .3); print('content box (1x)', xs.min() / S, ys.min() / S, xs.max() / S, ys.max() / S)
box = (xs.min() - 8, ys.min() - 8, xs.max() + 9, ys.max() + 9)
im = Image.fromarray(out, 'RGBA').crop(box); im.save(R / 'video/assets/brand/acaizinho-logo.png'); print(im.size)
