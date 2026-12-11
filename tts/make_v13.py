"""English VO for WHAT IF EP001 V2.1 with voice 13 (VoiceStudio, OmniVoice voice design).

Voice 13 = saved VoiceStudio voice 2f2070d9 "HM Young Very High"
(male, young adult, very high pitch, american accent), chosen by the user.
Each line is generated locally through the VoiceStudio CLI, checked by Whisper
against the script, and retried with another seed if words are missing.

Run: python tts/make_v13.py [line numbers...]
Writes video/public/voice/v13/LNN.wav (48 kHz mono) and deliverables/v2.1/voice_v13_log.json
"""
import difflib
import json
import os
import re
import subprocess
import sys

import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CLI = os.path.expandvars(r"%LOCALAPPDATA%\Programs\VoiceStudio\resources\cli\voicestudio.exe")
VOICE = "2f2070d9"
SPEED = 1.08
SEED0 = 1200
OUT = os.path.join(ROOT, "video", "public", "voice", "v13")
RAW = os.path.join(ROOT, "tts", "v13_raw")
LOG = os.path.join(ROOT, "deliverables", "v2.1", "voice_v13_log.json")


def script():
    out = {}
    for ln in open(os.path.join(ROOT, "deliverables", "v2", "script_v3_en.txt"), encoding="utf-8"):
        ln = ln.strip()
        if ln[:2].isdigit():
            out[int(ln[:2])] = ln[3:].strip()
    return out


norm = lambda t: re.sub(r"[^a-z ]", "", t.lower()).split()


def main():
    L = script()
    want = [int(a) for a in sys.argv[1:]] or sorted(L)
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(RAW, exist_ok=True)
    os.makedirs(os.path.dirname(LOG), exist_ok=True)
    log = json.load(open(LOG)) if os.path.exists(LOG) else {}
    show = json.loads(subprocess.run([CLI, "--json", "voices", "show", VOICE], capture_output=True, text=True).stdout)
    m = WhisperModel("small", device="cpu", compute_type="int8")
    for n in want:
        best = None
        for k in range(8):
            seed = SEED0 + n * 7 + k * 13
            raw = os.path.join(RAW, f"L{n:02d}_s{seed}.wav")
            r = subprocess.run([CLI, "speak", "--voice", VOICE, "--language", "English", "--speed", str(SPEED), "--seed", str(seed), "-o", raw, "--overwrite", L[n]], capture_output=True, text=True)
            if r.returncode:
                sys.exit(f"VoiceStudio failed on line {n}: {r.stderr[:300]}")
            heard = " ".join(s.text for s in m.transcribe(raw, language="en")[0]).strip()
            score = difflib.SequenceMatcher(None, norm(heard), norm(L[n])).ratio()
            if best is None or score > best[0]:
                best = (score, raw, seed, heard)
            if score >= 0.9:
                break
        score, raw, seed, heard = best
        x, sr = sf.read(raw)
        x = x if x.ndim == 1 else x.mean(1)
        nz = np.where(np.abs(x) > 0.01)[0]
        x = x[max(0, nz[0] - int(0.03 * sr)) : nz[-1] + int(0.08 * sr)]
        tmp = os.path.join(RAW, "_trim.wav")
        sf.write(tmp, x, sr)
        out = os.path.join(OUT, f"L{n:02d}.wav")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", tmp, "-af", "loudnorm=I=-18:TP=-2:LRA=11", "-ar", "48000", "-ac", "1", out], check=True)
        dur = sf.info(out).duration
        log[str(n)] = {"text": L[n], "voice_id": VOICE, "voice_name": show.get("name"), "instruct": show.get("instruct"),
                       "engine": "omnivoice (k2-fsa/OmniVoice) via VoiceStudio 0.5.10", "speed": SPEED, "seed": seed,
                       "whisper_match": round(score, 3), "heard": heard, "duration": round(dur, 3), "file": os.path.relpath(out, ROOT)}
        json.dump(log, open(LOG, "w"), indent=1)
        print(f"L{n:02d} {dur:5.2f}s match {score:.2f} seed {seed} | {heard}", flush=True)


if __name__ == "__main__":
    main()
