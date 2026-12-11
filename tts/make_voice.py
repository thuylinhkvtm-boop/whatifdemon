"""Tạo giọng đọc cho từng dòng kịch bản bằng VieNeu-TTS v3 Turbo.

Chạy: tts/.venv/Scripts/python tts/make_voice.py <kich-ban.md> <thư mục ra> [giọng] [tốc độ]
Đọc các dòng đánh số "1. ..." trong file kịch bản, ghi LNN.wav (48 kHz).
`tốc độ` (vd 1.15) tăng nhịp đọc bằng ffmpeg atempo, giữ nguyên cao độ —
v3 Turbo không có tham số tốc độ.
"""
import os
import re
import subprocess
import sys
import time

sys.stdout.reconfigure(encoding="utf-8")
from vieneu import Vieneu

script, outdir = sys.argv[1], sys.argv[2]
voice = sys.argv[3] if len(sys.argv) > 3 else "Hải Đăng"
tempo = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
lines = [m.group(2).strip() for m in re.finditer(r"^(\d+)\.\s+(.+)$", open(script, encoding="utf-8").read(), re.M)]
os.makedirs(outdir, exist_ok=True)

tts = Vieneu()
total = 0.0
for i, text in enumerate(lines, 1):
    t = time.time()
    audio = tts.infer(text, voice=voice)
    path = os.path.join(outdir, f"L{i:02d}.wav")
    tts.save(audio, path)
    dur = len(audio) / 48000
    if tempo != 1.0:
        tmp = path + ".tmp.wav"
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", path, "-filter:a", f"atempo={tempo}", tmp], check=True)
        os.replace(tmp, path)
        dur /= tempo
    total += dur
    print(f"L{i:02d} {dur:5.1f}s ({time.time() - t:.1f}s) {text}")
print(f"tổng {total:.1f}s")
