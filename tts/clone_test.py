"""Nhân bản giọng từ các đoạn mẫu rồi đọc thử dòng 1–2 kịch bản tiếng Anh.

Chạy: tts/.venv/Scripts/python tts/clone_test.py <thư mục mẫu> <thư mục ra> [drama]
Mỗi <tên>.wav trong thư mục mẫu (3–8 giây, sạch) thành <thư mục ra>/<tên>.wav.
`drama`: cùng câu chữ nhưng thêm dấu ngắt (… ? — !) để giọng nhấn nhá, và
temperature cao hơn cho ngữ điệu biến hóa hơn. Giọng nhân bản cũng bắt chước
cách đọc của đoạn mẫu, nên dùng đoạn mẫu đọc kịch tính (ref-us-drama).
"""
import glob
import os
import sys
import time

sys.stdout.reconfigure(encoding="utf-8")
from vieneu import Vieneu

TEXT = (
    "If Muzan turned Tanjiro into a demon instead of Nezuko, the whole Demon Slayer story "
    "could be flipped upside down. First, Nezuko would be taken by Giyu to train as a demon slayer."
)

DRAMA_TEXT = (
    "If Muzan turned Tanjiro into a demon... instead of Nezuko? "
    "The whole Demon Slayer story could be flipped — upside down! "
    "First, Nezuko would be taken by Giyu... to train as a demon slayer."
)

refdir, outdir = sys.argv[1], sys.argv[2]
drama = len(sys.argv) > 3 and sys.argv[3] == "drama"
text = DRAMA_TEXT if drama else TEXT
os.makedirs(outdir, exist_ok=True)
tts = Vieneu()
for ref in sorted(glob.glob(os.path.join(refdir, "*.wav"))):
    name = os.path.splitext(os.path.basename(ref))[0]
    t = time.time()
    # references are clean studio TTS, so no denoising
    audio = tts.infer(text, ref_audio=ref, denoise=False, temperature=0.95 if drama else 0.8)
    path = os.path.join(outdir, f"{name}.wav")
    tts.save(audio, path)
    print(f"{name}: {len(audio) / 48000:.1f}s audio, {time.time() - t:.1f}s -> {path}")
