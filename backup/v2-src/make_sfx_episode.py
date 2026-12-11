"""Synthesize the extra sounds for the full WHAT IF episode (no downloads,
no anime music: the score is an original drone made here).

Run: python video/scripts/make_sfx_episode.py
Writes 48 kHz mono WAVs into video/public/sfx/:
  wind_loop  snowy night wind, 10 s loop
  room_loop  quiet interior room tone, 10 s loop
  score      64 s dark drone with a slow pulse (ducked under the voice)
  heartbeat  two thumps
  crack      wood snapping
  fire       flame burst (whoosh + crackle)
  snap       taut thread snapping
  birds      morning chirps, 7 s
  swell      warm rising tone (sunlight)
"""
import os

import numpy as np
import soundfile as sf

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
rng = np.random.default_rng(11)


def t(sec):
    return np.arange(int(sec * SR)) / SR


def lp(x, cut):
    # FFT brick-ish low-pass (fast for long signals)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / (1 + (f / cut) ** 4)
    return np.fft.irfft(X, len(x))


def hp(x, cut):
    return x - lp(x, cut)


def env(n, a, d):
    x = np.arange(n) / SR
    return np.minimum(1, x / max(a, 1e-4)) * np.exp(-np.maximum(0, x - a) / d)


def save(name, x, peak=0.8, fade=0.005):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    k = int(fade * SR)
    x[:k] *= np.linspace(0, 1, k)
    x[-k:] *= np.linspace(1, 0, k)
    sf.write(os.path.join(OUT, f"{name}.wav"), x.astype(np.float32), SR)
    print(name, f"{len(x) / SR:.1f}s")


def loopable(x, xf=0.5):
    """crossfade the tail into the head so the loop has no seam"""
    k = int(xf * SR)
    head = x[:k].copy()
    x = x[k:]
    x[-k:] = x[-k:] * np.linspace(1, 0, k) + head * np.linspace(0, 1, k)
    return x


# wind: band noise with slow gusts
n = int(10.5 * SR)
w = lp(hp(rng.standard_normal(n), 150), 1200)
gust = 0.55 + 0.45 * np.sin(2 * np.pi * t(10.5) * 0.13) * np.sin(2 * np.pi * t(10.5) * 0.31 + 1)
save("wind_loop", loopable(w * gust), 0.55, 0.001)

# room tone
n = int(10.5 * SR)
save("room_loop", loopable(lp(rng.standard_normal(n), 300) + 0.2 * lp(rng.standard_normal(n), 2000)), 0.25, 0.001)

# score: low drone (two detuned saws through a slow filter) + pulse
D = 64
tt = t(D)
saw = lambda f: 2 * ((tt * f) % 1) - 1  # noqa: E731
drone = saw(55) + saw(55.4) + 0.6 * saw(82.4) + 0.4 * saw(110.3)
drone = lp(drone, 420)
pulse = np.zeros_like(tt)
for k in np.arange(0, D, 60 / 72):  # 72 bpm heartbeat-like pulse
    i = int(k * SR)
    m = min(len(pulse) - i, int(0.3 * SR))
    pulse[i : i + m] += np.sin(2 * np.pi * 48 * t(0.3)[:m]) * env(m, 0.003, 0.08)
shimmer = lp(hp(rng.standard_normal(len(tt)), 3000), 6000) * 0.04 * (0.5 + 0.5 * np.sin(2 * np.pi * tt / 16))
swell = np.interp(tt, [0, 4, 40, 52, 60, D], [0, 0.7, 0.85, 1.0, 0.6, 0])
save("score", (drone * 0.5 + pulse * 0.8 + shimmer) * swell, 0.6, 0.05)

# heartbeat
n = int(1.2 * SR)
hb = np.zeros(n)
for off, a in ((0, 1), (0.22, 0.7)):
    i = int(off * SR)
    m = int(0.25 * SR)
    hb[i : i + m] += a * np.sin(2 * np.pi * 52 * t(0.25)) * env(m, 0.004, 0.06)
save("heartbeat", hb, 0.85)

# wood crack
n = int(0.8 * SR)
crack = hp(rng.standard_normal(n), 1500) * env(n, 0.0005, 0.03)
splint = np.zeros(n)
for k in rng.uniform(0.01, 0.3, 14):
    i = int(k * SR)
    m = int(0.02 * SR)
    splint[i : i + m] += hp(rng.standard_normal(m), 2500) * rng.uniform(0.2, 0.6)
body = lp(rng.standard_normal(n), 500) * env(n, 0.002, 0.12)
save("crack", crack + splint + body * 0.8, 0.85)

# fire burst
D = 1.6
n = int(D * SR)
tt = t(D)
roar = lp(rng.standard_normal(n), 900) * np.interp(tt, [0, 0.15, 0.6, D], [0, 1, 0.6, 0])
crackle = (rng.random(n) < 0.004).astype(float)
crackle = np.convolve(crackle, hp(rng.standard_normal(200), 3000), "same") * np.interp(tt, [0, 0.2, D], [0, 1, 0.2])
save("fire", roar + crackle * 0.6, 0.8)

# thread snap
n = int(0.5 * SR)
snap = hp(rng.standard_normal(n), 2000) * env(n, 0.0003, 0.012)
twang = np.sin(2 * np.pi * (900 - 500 * t(0.5)) * t(0.5)) * env(n, 0.001, 0.08)
save("snap", snap + twang * 0.4, 0.75)

# birds: little frequency-swept chirps
D = 7
n = int(D * SR)
birds = np.zeros(n)
for k in np.sort(rng.uniform(0.2, D - 0.5, 18)):
    i = int(k * SR)
    for j in range(int(rng.integers(2, 5))):
        L = 0.07
        m = int(L * SR)
        s = i + int(j * 0.09 * SR)
        if s + m >= n:
            continue
        f0 = rng.uniform(2800, 4200)
        ph = 2 * np.pi * np.cumsum(f0 + 1600 * np.sin(np.pi * t(L) / L)) / SR
        birds[s : s + m] += np.sin(ph) * np.hanning(m) * rng.uniform(0.3, 0.8)
save("birds", birds, 0.4)

# warm swell
D = 2.5
tt = t(D)
sw = sum(np.sin(2 * np.pi * f * tt) * a for f, a in ((220, 1), (330, 0.6), (440, 0.4), (660, 0.2)))
save("swell", sw * np.interp(tt, [0, 1.6, D], [0, 1, 0]), 0.5)
