"""Synthesize the sound effects for the Mugen Train preview (no downloads).

Run: python video/scripts/make_sfx_train.py
Writes 48 kHz mono WAVs into video/public/sfx/:
  train_loop  12 s of wheels on rail joints (clack-clack) with low rumble
  punch       body hit: low thump + crack
  rip         cloth tearing
  regen       wet sizzle that swells and settles (wound knitting)
  steam       soft hiss tail
  draw        sword leaving the sheath: scrape then ring
  ring        bright blade ring (for the guard settling)
  rattle      door glass rattling in its frame
"""
import os

import numpy as np
import soundfile as sf

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
rng = np.random.default_rng(7)


def t(sec):
    return np.arange(int(sec * SR)) / SR


def env(n, a, d):
    """attack a s, exponential decay d s"""
    x = np.arange(n) / SR
    e = np.minimum(1, x / max(a, 1e-4)) * np.exp(-np.maximum(0, x - a) / d)
    return e


def lowpass(x, cut):
    # one-pole low-pass
    a = np.exp(-2 * np.pi * cut / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


def highpass(x, cut):
    return x - lowpass(x, cut)


def norm(x, peak=0.9):
    return x / (np.max(np.abs(x)) + 1e-9) * peak


def save(name, x, peak=0.9):
    x = norm(x, peak)
    # 5 ms fades so nothing clicks
    f = int(0.005 * SR)
    x[:f] *= np.linspace(0, 1, f)
    x[-f:] *= np.linspace(1, 0, f)
    sf.write(os.path.join(OUT, f"{name}.wav"), x.astype(np.float32), SR)
    print(name, f"{len(x) / SR:.2f}s")


def clack(dur=0.12, f=180):
    n = int(dur * SR)
    x = rng.standard_normal(n) * env(n, 0.001, 0.018)
    x = lowpass(x, 2400)
    x += np.sin(2 * np.pi * f * t(dur)) * env(n, 0.001, 0.04) * 0.8
    return x


# ---- train loop: pairs of clacks every rail length, constant rumble ----
L = 12.0
loop = np.zeros(int(L * SR))
rumble = lowpass(rng.standard_normal(len(loop)), 90) * 3
rumble *= 1 + 0.25 * np.sin(2 * np.pi * 0.7 * t(L))
loop += rumble
period = 0.92  # one rail length at night-train speed
for k in np.arange(0, L, period):
    for off, f in ((0.0, 170), (0.16, 150)):
        i = int((k + off) * SR)
        c = clack(f=f) * (0.85 + 0.3 * rng.random())
        loop[i : i + len(c)] += c[: len(loop) - i]
loop += highpass(rng.standard_normal(len(loop)), 3000) * 0.015  # air hiss
save("train_loop", loop, 0.7)

# ---- punch ----
n = int(0.6 * SR)
tt = t(0.6)
thump = np.sin(2 * np.pi * (55 + 90 * np.exp(-tt * 30)) * tt) * env(n, 0.002, 0.12)
crack = lowpass(rng.standard_normal(n), 5000) * env(n, 0.0005, 0.015)
body = lowpass(rng.standard_normal(n), 700) * env(n, 0.002, 0.07)
save("punch", thump * 1.0 + crack * 0.5 + body * 0.6)

# ---- cloth rip: bursts of band noise with a crackle texture ----
n = int(0.45 * SR)
x = highpass(lowpass(rng.standard_normal(n), 6000), 900)
grain = (rng.random(n) < 0.02).astype(float)
grain = np.convolve(grain, np.hanning(120), "same")
shape = np.interp(np.arange(n), [0, n * 0.05, n * 0.6, n], [0, 1, 0.7, 0])
save("rip", x * (0.4 + grain) * shape, 0.75)

# ---- regeneration: wet sizzle that swells then settles, low pulse ----
D = 1.6
n = int(D * SR)
tt = t(D)
sizzle = highpass(rng.standard_normal(n), 2500) * (rng.random(n) < 0.12)
sizzle = lowpass(sizzle, 7000)
swell = np.interp(tt, [0, 0.25, 1.0, D], [0, 1, 0.8, 0])
pulse = np.sin(2 * np.pi * 70 * tt) * (0.5 + 0.5 * np.sin(2 * np.pi * 5 * tt)) * swell
squelch = lowpass(rng.standard_normal(n), 400) * swell * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * tt))
save("regen", sizzle * swell * 0.6 + pulse * 0.5 + squelch * 0.8, 0.7)

# ---- steam hiss ----
n = int(1.2 * SR)
x = highpass(lowpass(rng.standard_normal(n), 9000), 1800)
save("steam", x * np.interp(np.arange(n), [0, n * 0.1, n], [0, 1, 0]), 0.5)

# ---- sword draw: metal scrape then a ring ----
D = 1.4
n = int(D * SR)
tt = t(D)
scrape_n = int(0.35 * SR)
scr = highpass(rng.standard_normal(scrape_n), 3000)
scr *= np.interp(np.arange(scrape_n), [0, scrape_n * 0.7, scrape_n], [0.3, 1, 0])
ring = sum(np.sin(2 * np.pi * f * tt) * a for f, a in ((2380, 1), (3570, 0.5), (5210, 0.3), (1190, 0.25)))
ring *= env(n, 0.003, 0.35)
draw = np.zeros(n)
draw[:scrape_n] += scr * 0.6
k = int(0.3 * SR)
draw[k:] += ring[: n - k] * 0.5
save("draw", draw, 0.8)

# ---- short ring ----
n = int(0.9 * SR)
tt = t(0.9)
ring = sum(np.sin(2 * np.pi * f * tt) * a for f, a in ((2990, 1), (4480, 0.4), (1495, 0.3))) * env(n, 0.002, 0.22)
save("ring", ring, 0.6)

# ---- door glass rattle ----
n = int(0.7 * SR)
hits = np.zeros(n)
for i, k in enumerate(np.cumsum(rng.uniform(0.02, 0.06, 18))):
    j = int(k * SR)
    if j < n:
        hits[j] = np.exp(-i * 0.18)
glass = np.convolve(hits, np.sin(2 * np.pi * 3100 * t(0.02)) * np.hanning(int(0.02 * SR)), "same")
wood = np.convolve(hits, lowpass(rng.standard_normal(int(0.02 * SR)), 800), "same")
save("rattle", glass * 0.6 + wood, 0.6)
