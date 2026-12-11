"""Thử các giọng nam của VieNeu-TTS v3 Turbo với cùng một câu trong kịch bản.

Chạy: tts/.venv/Scripts/python tts/voices_test.py [giọng1,giọng2,...] [en]
Kết quả: tts/samples/<giọng>.wav (tiếng Việt) hoặc tts/samples-en/<giọng>.wav
"""
import os
import sys
import time

sys.stdout.reconfigure(encoding="utf-8")
from vieneu import Vieneu

EN = len(sys.argv) > 2 and sys.argv[2] == "en"
TEXT = (
    "If Muzan turned Tanjiro into a demon instead of Nezuko, "
    "the whole Demon Slayer story could be flipped upside down."
    if EN
    else "Nếu Muzan biến Tanjiro thành quỷ thay vì Nezuko, "
    "toàn bộ cốt truyện Demon Slayer có thể bị đảo ngược."
)

out = os.path.join(os.path.dirname(__file__), "samples-en" if EN else "samples")
os.makedirs(out, exist_ok=True)

tts = Vieneu()  # mặc định: v3 Turbo, 48 kHz (CPU → ONNX)
voices = tts.list_preset_voices()
print("Giọng có sẵn:")
for label, vid in voices:
    print(f"  {label}  ->  {vid}")

wanted = sys.argv[1].split(",") if len(sys.argv) > 1 else []
for label, vid in voices:
    if EN and not label.split("—")[1].strip().startswith("Nam"):
        continue  # English test: male voices only (label: "Tên — Nam · Vùng · Phong cách")
    if wanted and not any(w in label for w in wanted):
        continue
    t = time.time()
    audio = tts.infer(TEXT, voice=vid)
    path = os.path.join(out, f"{vid}.wav")
    tts.save(audio, path)
    print(f"{label}: {len(audio) / 48000:.1f}s audio, {time.time() - t:.1f}s xử lý -> {path}")
