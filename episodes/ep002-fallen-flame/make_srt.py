"""Build the EP002 subtitle file (SRT) from the VO word timings and the sequence layout.

Reads video/src/whatif/ep002/timing_ep002.json (ElevenLabs word timestamps) and the
sequence lengths / VO start beats from the scene sources, so it stays in sync with
the edit. 1 beat = 1/30 s. Usage: python3 make_srt.py > the_fallen_flame.en.srt
"""
import json, re, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[2] / "video/src/whatif/ep002"
src = "".join(p.read_text() for p in ROOT.glob("s*.tsx"))
const = {m[0]: int(m[1]) for m in re.findall(r"export const (\w+) = (\d+);", src)}
ep = (ROOT / "Episode3.tsx").read_text()
seqs = re.findall(r'len: (S\d_LEN), C: \w+, vo: \[(.*?)\], sfx', ep)
timing = json.loads((ROOT / "timing_ep002.json").read_text())

starts = []  # (line number, start seconds)
t0 = 0
for ln, vo in seqs:
    for line, at in re.findall(r"\[(\d+), (\w+)\]", vo):
        starts.append((int(line), (t0 + const[at]) / 30))
    t0 += const[ln]

def ts(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); sec, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{sec:02},{ms:03}"

cues = []
for line, at in starts:
    words = timing[f"L{line:02}"]["words"]
    group = []
    for i, (w, a, b) in enumerate(words):
        group.append((w, a, b))
        text = " ".join(x[0] for x in group)
        brk = w[-1] in ".,?!…" or len(text) > 34 or i == len(words) - 1
        if brk:
            cues.append([at + group[0][1], at + group[-1][2] + 0.15, text])
            group = []
for i in range(len(cues) - 1):  # no overlaps
    cues[i][1] = min(cues[i][1], cues[i + 1][0] - 0.01)
cues[-1][1] = min(cues[-1][1], t0 / 30)  # never past the end of the video

def wrap(t):
    if len(t) <= 22: return t
    w = t.split(); best = min(range(1, len(w)), key=lambda k: abs(len(" ".join(w[:k])) - len(" ".join(w[k:]))))
    return " ".join(w[:best]) + "\n" + " ".join(w[best:])

out = []
for n, (a, b, t) in enumerate(cues, 1):
    out.append(f"{n}\n{ts(a)} --> {ts(b)}\n{wrap(t)}\n")
sys.stdout.write("\n".join(out))
