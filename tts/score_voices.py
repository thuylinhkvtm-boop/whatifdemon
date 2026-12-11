"""Chấm các mẫu giọng: độ trầm (F0), tốc độ (âm tiết/giây), độ rõ chữ (Whisper nghe lại).

Chạy bằng python hệ thống (có faster-whisper): python tts/score_voices.py [en]
"""
import glob
import os
import re
import sys
import unicodedata

import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel

sys.stdout.reconfigure(encoding="utf-8")
EN = len(sys.argv) > 1 and sys.argv[1] == "en"
TEXT = (
    "If Muzan turned Tanjiro into a demon instead of Nezuko, the whole Demon Slayer story could be flipped upside down."
    if EN
    else "Nếu Muzan biến Tanjiro thành quỷ thay vì Nezuko, toàn bộ cốt truyện Demon Slayer có thể bị đảo ngược."
)


def words(s):
    s = unicodedata.normalize("NFC", s.lower())
    return re.findall(r"\w+", s)


def wer(ref, hyp):
    r, h = words(ref), words(hyp)
    d = np.arange(len(h) + 1)
    for i, rw in enumerate(r, 1):
        prev, d[0] = d.copy(), i
        for j, hw in enumerate(h, 1):
            d[j] = min(prev[j] + 1, d[j - 1] + 1, prev[j - 1] + (rw != hw))
    return d[-1] / len(r)


def f0(y, sr):
    # median pitch over voiced 40 ms frames (autocorrelation, 60–300 Hz)
    n = int(0.04 * sr)
    out = []
    for i in range(0, len(y) - n, n // 2):
        f = y[i : i + n] - y[i : i + n].mean()
        if np.sqrt((f**2).mean()) < 0.02:
            continue
        ac = np.correlate(f, f, "full")[n - 1 :]
        lo, hi = int(sr / 300), int(sr / 60)
        k = lo + np.argmax(ac[lo:hi])
        if ac[k] > 0.4 * ac[0]:
            out.append(sr / k)
    return np.median(out) if out else 0


model = WhisperModel("medium", device="cpu", compute_type="int8")
syl = len(words(TEXT))
rows = []
for p in sorted(glob.glob(os.path.join(os.path.dirname(__file__), "samples-en" if EN else "samples", "*.wav"))):
    y, sr = sf.read(p)
    if y.ndim > 1:
        y = y.mean(1)
    y16 = np.interp(np.arange(0, len(y), sr / 16000), np.arange(len(y)), y).astype(np.float32)
    segs, _ = model.transcribe(y16, language="en" if EN else "vi", beam_size=5)
    hyp = " ".join(s.text for s in segs)
    loud = np.abs(y) > 0.02
    speech = loud.sum() / sr
    rows.append((os.path.basename(p)[:-4], len(y) / sr, syl / (len(y) / sr), f0(y, sr), wer(TEXT, hyp), hyp.strip()))

print(f"{'giọng':<16}{'dài':>6}{'từ/s' if EN else 'âm/s':>7}{'F0 Hz':>7}{'lỗi':>6}  Whisper nghe được")
for r in sorted(rows, key=lambda r: r[4]):
    print(f"{r[0]:<16}{r[1]:>6.1f}{r[2]:>7.2f}{r[3]:>7.0f}{r[4]:>6.0%}  {r[5]}")
