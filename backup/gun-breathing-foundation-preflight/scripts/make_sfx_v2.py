"""Synthesize the extra V2 sound effects and ambience (no downloads, no music).

Run: python video/scripts/make_sfx_v2.py
Writes 48 kHz mono WAVs into video/public/sfx/:
  slash      sword cut: air whoosh + bright metallic ring
  clang      blade blocking a fist: short metallic hit
  boom       cinematic bass impact (sub drop + thump)
  hit        heavy body punch
  charge     rising energy build (1.2 s)
  curse      dark distorted pulse (1.5 s)
  debris     rubble and splinters falling (1.6 s)
  step       one footstep on dirt
  swoosh     transition whoosh (0.5 s)
  flame      fire ignition roar (1.4 s)
  forest_loop night forest ambience (10 s loop)
"""
import os

import numpy as np
import soundfile as sf

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
rng = np.random.default_rng(23)


def t(sec):
    return np.arange(int(sec * SR)) / SR


def lp(x, cut):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / (1 + (f / cut) ** 4)
    return np.fft.irfft(X, len(x))


def hp(x, cut):
    return x - lp(x, cut)


def env(n, a, d):
    x = np.arange(n) / SR
    return np.minimum(1, x / max(a, 1e-4)) * np.exp(-np.maximum(0, x - a) / d)


def save(name, x, peak=0.8, fade=0.004):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    k = int(fade * SR)
    x[:k] *= np.linspace(0, 1, k)
    x[-k:] *= np.linspace(1, 0, k)
    sf.write(os.path.join(OUT, f"{name}.wav"), x.astype(np.float32), SR)
    print(name, f"{len(x) / SR:.2f}s")


def noise(n):
    return rng.standard_normal(n)


# slash: band-swept noise + metallic partials
D = 0.6
n = int(D * SR)
tt = t(D)
sweep = np.zeros(n)
w = noise(n)
for i, c in enumerate(np.linspace(800, 6000, 8)):
    seg = slice(int(i * n / 10), int((i + 3) * n / 10))
    sweep[seg] += hp(lp(w, c * 1.4), c * 0.6)[seg]
air = sweep * np.interp(tt, [0, 0.06, 0.2, D], [0, 1, 0.3, 0])
ring = sum(np.sin(2 * np.pi * f * tt) * a for f, a in ((2630, 1), (3910, 0.6), (5220, 0.4))) * env(n, 0.002, 0.18)
save("slash", air + ring * 0.25, 0.8)

# clang
D = 0.7
n = int(D * SR)
tt = t(D)
clang = sum(np.sin(2 * np.pi * f * tt + p) * a for f, a, p in ((1180, 1, 0), (1710, 0.7, 1), (2950, 0.5, 2), (4400, 0.3, 3))) * env(n, 0.001, 0.12)
save("clang", clang + hp(noise(n), 3000) * env(n, 0.0005, 0.01) * 0.6, 0.8)

# boom: sub drop
D = 2.2
n = int(D * SR)
tt = t(D)
f0 = 70 * np.exp(-tt * 1.6) + 32
sub = np.sin(2 * np.pi * np.cumsum(f0) / SR) * env(n, 0.005, 0.7)
thump = lp(noise(n), 180) * env(n, 0.001, 0.08)
save("boom", sub + thump * 0.8, 0.9)

# hit: heavy punch
D = 0.5
n = int(D * SR)
body = lp(noise(n), 250) * env(n, 0.001, 0.06)
snap = hp(noise(n), 2000) * env(n, 0.0003, 0.008)
low = np.sin(2 * np.pi * 60 * t(D)) * env(n, 0.002, 0.09)
save("hit", body + snap * 0.5 + low, 0.9)

# charge: rising tone + noise swell
D = 1.2
tt = t(D)
fr = 120 + 900 * (tt / D) ** 2
tone = np.sin(2 * np.pi * np.cumsum(fr) / SR) + 0.5 * np.sin(2 * np.pi * np.cumsum(fr * 1.5) / SR)
sw = hp(noise(len(tt)), 1500) * (tt / D) ** 2
save("charge", (tone * 0.6 + sw * 0.4) * np.interp(tt, [0, D * 0.9, D], [0.1, 1, 0]), 0.7)

# curse: detuned low pulse, distorted
D = 1.5
tt = t(D)
c = np.sin(2 * np.pi * 55 * tt) + np.sin(2 * np.pi * 58 * tt) + 0.5 * np.sin(2 * np.pi * 110.7 * tt)
c = np.tanh(c * 2.5) * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * tt))
save("curse", c * np.interp(tt, [0, 0.05, 1.0, D], [0, 1, 0.7, 0]) + hp(noise(len(tt)), 4000) * 0.05, 0.75)

# debris: many small knocks + low rumble
D = 1.6
n = int(D * SR)
deb = np.zeros(n)
for k in np.sort(rng.uniform(0, 1.2, 40)):
    i = int(k * SR)
    m = int(0.03 * SR)
    if i + m < n:
        deb[i : i + m] += lp(noise(m), rng.uniform(800, 3000)) * env(m, 0.0005, 0.008) * rng.uniform(0.2, 1)
rum = lp(noise(n), 120) * np.interp(t(D), [0, 0.05, D], [0, 1, 0])
save("debris", deb + rum * 0.6, 0.8)

# step
D = 0.25
n = int(D * SR)
save("step", lp(noise(n), 900) * env(n, 0.002, 0.03) + hp(noise(n), 3000) * env(n, 0.001, 0.01) * 0.2, 0.6)

# swoosh
D = 0.5
tt = t(D)
n = len(tt)
s = np.zeros(n)
w = noise(n)
for i, cc in enumerate(np.linspace(300, 3000, 6)):
    seg = slice(int(i * n / 7), int((i + 2) * n / 7))
    s[seg] += hp(lp(w, cc * 1.5), cc * 0.5)[seg]
save("swoosh", s * np.sin(np.pi * tt / D), 0.6)

# flame ignition
D = 1.4
n = int(D * SR)
tt = t(D)
roar = lp(noise(n), 700) * np.interp(tt, [0, 0.08, 0.5, D], [0, 1, 0.6, 0])
cr = (rng.random(n) < 0.006).astype(float)
cr = np.convolve(cr, hp(noise(160), 3000), "same") * np.interp(tt, [0, 0.1, D], [0, 1, 0.2])
whump = np.sin(2 * np.pi * 80 * tt) * env(n, 0.01, 0.15)
save("flame", roar + cr * 0.5 + whump * 0.7, 0.8)

# forest night ambience: soft wind + crickets
D = 10.5
n = int(D * SR)
tt = t(D)
wind = lp(hp(noise(n), 120), 800) * (0.6 + 0.4 * np.sin(2 * np.pi * tt * 0.11))
crick = np.zeros(n)
for k in np.arange(0.2, D - 0.3, 0.37):
    i = int((k + rng.uniform(0, 0.1)) * SR)
    m = int(0.06 * SR)
    crick[i : i + m] += np.sin(2 * np.pi * 4300 * t(0.06)[:m]) * np.hanning(m) * (0.5 + 0.5 * np.sin(2 * np.pi * 60 * t(0.06)[:m]))
amb = wind + crick * 0.12
k = int(0.5 * SR)
head = amb[:k].copy()
amb = amb[k:]
amb[-k:] = amb[-k:] * np.linspace(1, 0, k) + head * np.linspace(0, 1, k)
save("forest_loop", amb, 0.4, 0.001)
