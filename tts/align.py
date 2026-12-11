"""Canh thời gian từng âm tiết của giọng đọc để làm phụ đề khớp tiếng.

Chạy: python tts/align.py <kich-ban.md> <thư mục wav> <ra.json> [vi|en]
Whisper nghe lại từng LNN.wav (word timestamps); các âm tiết trong kịch bản
được ghép với từ nghe được (difflib), chỗ không khớp thì nội suy.
Ghi JSON: [{line, file, duration, text, wer, words: [{w, start, end}]}]
"""
import difflib
import json
import os
import re
import sys
import unicodedata

import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel

sys.stdout.reconfigure(encoding="utf-8")
script, wavdir, outpath = sys.argv[1:4]
lang = sys.argv[4] if len(sys.argv) > 4 else "vi"
lines = [m.group(2).strip() for m in re.finditer(r"^(\d+)\.\s+(.+)$", open(script, encoding="utf-8").read(), re.M)]


def norm(w):
    return re.sub(r"[^\w]", "", unicodedata.normalize("NFC", w.lower()))


model = WhisperModel("medium", device="cpu", compute_type="int8")
result = []
for i, text in enumerate(lines, 1):
    path = os.path.join(wavdir, f"L{i:02d}.wav")
    y, sr = sf.read(path)
    if y.ndim > 1:
        y = y.mean(1)
    dur = len(y) / sr
    y16 = np.interp(np.arange(0, len(y), sr / 16000), np.arange(len(y)), y).astype(np.float32)
    def listen(prompt):
        segs, _ = model.transcribe(y16, language=lang, beam_size=5, word_timestamps=True, initial_prompt=prompt)
        return [(norm(w.word), w.start, w.end) for s in segs for w in s.words if norm(w.word)]

    heard = listen(text)
    if len(heard) < 0.8 * len(text.split()):  # the prompt sometimes makes whisper skip the start
        heard = listen(None)
    toks = text.split()  # display tokens, punctuation kept
    keys = [norm(t) for t in toks]
    times = [None] * len(toks)
    sm = difflib.SequenceMatcher(a=keys, b=[h[0] for h in heard], autojunk=False)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            h = heard[blk.b + k]
            times[blk.a + k] = (h[1], h[2])
    # fill gaps by interpolating between known neighbours
    known = [k for k, t in enumerate(times) if t]
    for k in range(len(toks)):
        if times[k]:
            continue
        prev = max([j for j in known if j < k], default=None)
        nxt = min([j for j in known if j > k], default=None)
        a = times[prev][1] if prev is not None else 0.0
        b = times[nxt][0] if nxt is not None else dur
        lo = prev if prev is not None else -1
        hi = nxt if nxt is not None else len(toks)
        n = hi - lo - 1  # unmatched tokens in this gap, share [a, b] evenly
        times[k] = (a + (b - a) * (k - lo - 1) / n, a + (b - a) * (k - lo) / n)
    hyp = " ".join(h[0] for h in heard)
    m = sum(b.size for b in sm.get_matching_blocks())
    acc = m / len(keys)
    result.append(
        {
            "line": i,
            "file": f"L{i:02d}.wav",
            "duration": round(dur, 3),
            "text": text,
            "match": round(acc, 3),
            "heard": hyp,
            "words": [{"w": t, "start": round(s, 3), "end": round(e, 3)} for t, (s, e) in zip(toks, times)],
        }
    )
    print(f"L{i:02d} {dur:4.1f}s khớp {acc:4.0%}  nghe: {hyp}")

json.dump(result, open(outpath, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("->", outpath)
