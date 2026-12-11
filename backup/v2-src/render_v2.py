"""Render pipeline for WHAT IF EP001 V2 (Remotion, GPU ANGLE/D3D11).

Locked settings (see deliverables/v2/render_settings.md):
  per sequence : JPEG 95 frames -> libx264 veryfast CRF 18, yuv420p, 30 fps CFR
  jobs         : sequential, one browser job (--concurrency=1)
  retry        : 1 retry per sequence, then the SwiftShader fallback (--gl=swangle)
  resume       : manifest.json keyed by a fingerprint of sources + range + settings
  check        : ffprobe frame count must match before concat
  master       : H.264 High CRF 16, AAC 320 kbps, loudness ~ -14 LUFS,
                 sample peak <= -0.7 dBFS, +faststart; VO + SFX + ambience (no BGM)

usage (from video/):
  python scripts/render_v2.py render <out_dir> [--draft]   # --draft = 540x960 regression render
  python scripts/render_v2.py master <out_dir> <final.mp4>
"""
import hashlib
import json
import os
import subprocess
import sys

COMP = "WhatIfV2"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NPX = "npx.cmd" if os.name == "nt" else "npx"


def run(cmd, **kw):
    print("$", " ".join(cmd), flush=True)
    return subprocess.run(cmd, cwd=ROOT, **kw)


def sequences():
    """[(name, first_frame, last_frame)]: S*_LEN constants in the order Episode2 lists them"""
    import glob
    import re

    lens = {}
    for p in glob.glob(os.path.join(ROOT, "src/whatif/v2/*.tsx")):
        for n, v in re.findall(r"export const (S\d)_LEN = (\d+);", open(p, encoding="utf-8").read()):
            lens[n] = int(v)
    order = re.findall(r"len: (S\d)_LEN", open(os.path.join(ROOT, "src/whatif/v2/Episode2.tsx"), encoding="utf-8").read())
    out, at = [], 0
    for n in order:
        out.append((n.lower(), at, at + lens[n] - 1))
        at += lens[n]
    return out


SEQ_FILE = {"s1": "s12", "s2": "s12", "s3": "s34", "s4": "s34", "s5": "s5", "s6": "s678", "s7": "s678", "s8": "s678"}


def fingerprint(name, rng, draft):
    """content hash of everything that can change this sequence's picture:
    all sources except the other sequences' own files, plus voice/sfx"""
    import re

    h = hashlib.sha256()
    for base in ("src", "public/voice/joel", "public/sfx"):
        for d, _, files in sorted(os.walk(os.path.join(ROOT, base))):
            for f in sorted(files):
                m = re.fullmatch(r"(s\d+)\.tsx", f)
                if m and d.endswith("v2") and m.group(1) != SEQ_FILE[name]:
                    continue
                p = os.path.join(d, f)
                h.update(os.path.relpath(p, ROOT).encode())
                h.update(open(p, "rb").read())
    h.update(json.dumps([rng, draft]).encode())
    return h.hexdigest()[:16]


def frames_in(path):
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", path],
        capture_output=True,
        text=True,
    )
    try:
        return int(r.stdout.strip().split(",")[0])
    except ValueError:
        return -1


def render(out_dir, draft):
    os.makedirs(out_dir, exist_ok=True)
    man_path = os.path.join(out_dir, "manifest.json")
    man = json.load(open(man_path)) if os.path.exists(man_path) else {}
    for name, a, b in sequences():
        out = os.path.join(out_dir, f"{name}.mp4")
        fp = fingerprint(name, [a, b], draft)
        if man.get(name, {}).get("fp") == fp and frames_in(out) == b - a + 1:
            print(f"skip {name} (fingerprint ok)")
            continue
        base = [NPX, "remotion", "render", COMP, out, f"--frames={a}-{b}", "--image-format=jpeg", "--jpeg-quality=95",
                "--codec=h264", "--crf=18", "--x264-preset=veryfast", "--pixel-format=yuv420p", "--concurrency=1",
                "--muted", "--timeout=120000"]
        if draft:
            base += ["--scale=0.5"]
        ok = False
        for gl in ("angle", "angle", "swangle"):  # try, retry once, then the software fallback
            if run(base + [f"--gl={gl}"]).returncode == 0 and frames_in(out) == b - a + 1:
                ok = True
                man[name] = {"fp": fp, "frames": b - a + 1, "gl": gl}
                json.dump(man, open(man_path, "w"), indent=1)
                break
        if not ok:
            sys.exit(f"sequence {name} failed")
    # concat the picture
    lst = os.path.join(out_dir, "concat.txt")
    with open(lst, "w") as f:
        for name, _, _ in sequences():
            f.write(f"file '{name}.mp4'\n")
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", os.path.join(out_dir, "picture.mp4")], check=True)
    print("picture:", os.path.join(out_dir, "picture.mp4"), frames_in(os.path.join(out_dir, "picture.mp4")), "frames")


def master(out_dir, final):
    pic = os.path.join(out_dir, "picture.mp4")
    wav = os.path.join(out_dir, "mix.wav")
    run([NPX, "remotion", "render", COMP, wav, "--codec=wav", "--gl=angle"], check=True)
    # two-pass loudness to -14 LUFS, true peak -1 dBTP (keeps sample peak under -0.7 dBFS)
    meas = run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(meas[meas.rindex("{") : meas.rindex("}") + 1])
    ln = (f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:"
          f"measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    run(["ffmpeg", "-y", "-v", "error", "-i", pic, "-i", wav, "-map", "0:v", "-map", "1:a",
         "-c:v", "libx264", "-profile:v", "high", "-crf", "16", "-preset", "slow", "-pix_fmt", "yuv420p", "-r", "30",
         "-af", ln + ",aresample=48000", "-c:a", "aac", "-b:a", "320k", "-ar", "48000",
         "-movflags", "+faststart", "-shortest", final], check=True)
    print("master:", final)


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "render":
        render(os.path.abspath(sys.argv[2]), "--draft" in sys.argv)
    elif cmd == "master":
        master(os.path.abspath(sys.argv[2]), os.path.abspath(sys.argv[3]))
