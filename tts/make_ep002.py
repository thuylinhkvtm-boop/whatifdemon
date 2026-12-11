"""EP002 The Fallen Flame: post-process chosen ElevenLabs takes.

Input: raw takes (mp3) in RAW dir named LNN_<take>.mp3 and picks.json
(take, generation id, voice, word timestamps from ElevenLabs).
Per line: trim silence at both ends (keep 30 ms head / 80 ms tail),
loudnorm I=-18 TP=-2, 48 kHz mono -> video/public/voice/ep002/LNN.wav.
Writes ep002_timing.json (duration + word times shifted by the trim).
Usage: python3 tts/make_ep002.py RAW_DIR PICKS_JSON

Round 3: prompts carry eleven_v4 audio tags ("[sad] But when the sun rose…").
Tags are performance cues, not spoken words: they are dropped from the word list
and from "text" so captions and the SRT never show them.
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np

raw, picks_path = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.abspath(__file__))
out_dir = os.path.join(here, "..", "video", "public", "voice", "ep002")
os.makedirs(out_dir, exist_ok=True)
picks = json.load(open(picks_path))
SR = 48000
timing = {}
for line, p in sorted(picks.items()):
    src = os.path.join(raw, f"{line}_{p['take']}.mp3")
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         check=True, capture_output=True).stdout
    x = np.frombuffer(pcm, dtype=np.float32)
    win = int(0.01 * SR)
    n = len(x) // win
    rms = np.sqrt((x[: n * win].reshape(n, win) ** 2).mean(axis=1) + 1e-12)
    db = 20 * np.log10(rms)
    thr = db.max() - 40
    on = np.where(db > thr)[0]
    a = max(0, on[0] * win - int(0.03 * SR))
    b = min(len(x), (on[-1] + 1) * win + int(0.08 * SR))
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as t:
        tmp = t.name
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-af",
                    f"atrim=start={a / SR:.4f}:end={b / SR:.4f},asetpts=PTS-STARTPTS", "-ar", str(SR), "-ac", "1", tmp], check=True)
    out = os.path.join(out_dir, f"{line}.wav")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", tmp, "-af", "loudnorm=I=-18:TP=-2:LRA=11",
                    "-ar", str(SR), "-ac", "1", out], check=True)
    os.unlink(tmp)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out],
                               check=True, capture_output=True, text=True).stdout)
    off = a / SR
    tag = lambda w: w.strip().startswith("[") and w.strip().endswith("]")
    words = [[w, round(max(0.0, s - off), 3), round(max(0.0, e - off), 3)] for w, s, e in p["words"] if w.strip() and not tag(w)]
    words[-1][2] = min(words[-1][2], round(dur, 3))
    timing[line] = {"dur": round(dur, 3), "text": re.sub(r"\s*\[[^\]]*\]\s*", " ", p["text"]).strip(), "voice": p["voice"], "voice_id": p["voice_id"],
                    "gen": p["gen"], "model": "eleven_v4", "trim_start": round(off, 3), "words": words}
    print(f"{line} {dur:.2f}s trim {off:.2f}s first word {words[0][1]:.2f}s")
json.dump(timing, open(os.path.join(out_dir, "ep002_timing.json"), "w"), indent=1, ensure_ascii=False)
print("total speech", round(sum(v["dur"] for v in timing.values()), 2))
