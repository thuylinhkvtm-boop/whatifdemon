"""Render pipeline for WHAT IF EP002 "The Fallen Flame" (composition FallenFlame).

Same shape as render_v2.py, tuned for a CPU-only box (no GPU ANGLE):
  per sequence : JPEG 95 frames -> libx264 veryfast CRF 18, yuv420p, 30 fps, muted
  gl           : swangle (SwiftShader). Use --gl=angle on a machine with a GPU.
  resume       : manifest.json keyed by a fingerprint of sources + range + settings,
                 so a crashed or interrupted render picks up at the next sequence
  check        : ffprobe frame count must match before concat
  master       : full audio mix rendered as WAV, two-pass loudnorm to -14 LUFS / -2 dBTP,
                 H.264 High CRF 16, AAC 320k, +faststart

Speed on a 4-core cloud box with swangle: about 1.5 s per 540p frame, about 4x that at 1080.

usage (from video/):
  python3 scripts/render_ep002.py render <out_dir> [--draft] [--gl=angle] [--concurrency=3]
  python3 scripts/render_ep002.py master <out_dir> <final.mp4>
"""
import hashlib
import json
import os
import re
import subprocess
import sys

COMP = "FallenFlame"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = os.path.join(ROOT, "src/whatif/ep002")
NPX = "npx.cmd" if os.name == "nt" else "npx"


def run(cmd, **kw):
    print("$", " ".join(cmd), flush=True)
    return subprocess.run(cmd, cwd=ROOT, **kw)


def sequences():
    """[(id, first_frame, last_frame)] in the order Episode3 lists them (1 beat = 1 frame at 30 fps)"""
    lens = {}
    for f in os.listdir(EP):
        if f.endswith(".tsx"):
            lens.update({n: int(v) for n, v in re.findall(r"export const (S\d)_LEN = (\d+);", open(os.path.join(EP, f), encoding="utf-8").read())})
    order = re.findall(r'id: "(\d\d)".*?len: (S\d)_LEN', open(os.path.join(EP, "Episode3.tsx"), encoding="utf-8").read())
    out, at = [], 0
    for sid, n in order:
        out.append((f"s{sid}", at, at + lens[n] - 1))
        at += lens[n]
    return out


def fingerprint(rng, opts):
    h = hashlib.sha256()
    for base in ("src", "public/voice/ep002", "public/sfx"):
        for d, _, files in sorted(os.walk(os.path.join(ROOT, base))):
            for f in sorted(files):
                p = os.path.join(d, f)
                h.update(os.path.relpath(p, ROOT).encode())
                h.update(open(p, "rb").read())
    h.update(json.dumps([rng, opts]).encode())
    return h.hexdigest()[:16]


def frames_in(path):
    if not os.path.exists(path):
        return -1
    r = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", path],
                       capture_output=True, text=True)
    try:
        return int(r.stdout.strip().split(",")[0])
    except ValueError:
        return -1


def opt(name, default):
    for a in sys.argv:
        if a.startswith(f"--{name}="):
            return a.split("=", 1)[1]
    return default


def render(out_dir, draft):
    os.makedirs(out_dir, exist_ok=True)
    gl, conc = opt("gl", "swangle"), opt("concurrency", "3")
    man_path = os.path.join(out_dir, "manifest.json")
    man = json.load(open(man_path)) if os.path.exists(man_path) else {}
    for name, a, b in sequences():
        out = os.path.join(out_dir, f"{name}.mp4")
        fp = fingerprint([a, b], [draft, gl])
        if man.get(name, {}).get("fp") == fp and frames_in(out) == b - a + 1:
            print(f"skip {name} (fingerprint ok)")
            continue
        cmd = [NPX, "remotion", "render", COMP, out, f"--frames={a}-{b}", "--image-format=jpeg", "--jpeg-quality=95",
               "--codec=h264", "--crf=18", "--x264-preset=veryfast", "--pixel-format=yuv420p", f"--concurrency={conc}",
               "--muted", "--timeout=240000", f"--gl={gl}"] + (["--scale=0.5"] if draft else [])
        for _ in range(2):  # one retry
            if run(cmd).returncode == 0 and frames_in(out) == b - a + 1:
                man[name] = {"fp": fp, "frames": b - a + 1, "gl": gl, "draft": draft}
                json.dump(man, open(man_path, "w"), indent=1)
                break
        else:
            sys.exit(f"sequence {name} failed")
    lst = os.path.join(out_dir, "concat.txt")
    with open(lst, "w") as f:
        for name, _, _ in sequences():
            f.write(f"file '{name}.mp4'\n")
    pic = os.path.join(out_dir, "picture.mp4")
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", pic], check=True)
    print("picture:", pic, frames_in(pic), "frames")


def master(out_dir, final):
    pic = os.path.join(out_dir, "picture.mp4")
    wav = os.path.join(out_dir, "mix.wav")
    run([NPX, "remotion", "render", COMP, wav, "--codec=wav", f"--gl={opt('gl', 'swangle')}", "--scale=0.25", "--timeout=240000"], check=True)
    meas = run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "loudnorm=I=-14:TP=-2:LRA=11:print_format=json", "-f", "null", "-"],
               capture_output=True, text=True).stderr
    j = json.loads(meas[meas.rindex("{"): meas.rindex("}") + 1])
    ln = (f"loudnorm=I=-14:TP=-2:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:"
          f"measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    run(["ffmpeg", "-y", "-v", "error", "-i", pic, "-i", wav, "-map", "0:v", "-map", "1:a",
         "-c:v", "libx264", "-profile:v", "high", "-crf", "16", "-preset", "slow", "-pix_fmt", "yuv420p", "-r", "30",
         "-af", ln + ",aresample=48000", "-c:a", "aac", "-b:a", "320k", "-ar", "48000",
         "-movflags", "+faststart", "-shortest", final], check=True)
    print("master:", final)


if __name__ == "__main__":
    if sys.argv[1] == "render":
        render(os.path.abspath(sys.argv[2]), "--draft" in sys.argv)
    elif sys.argv[1] == "master":
        master(os.path.abspath(sys.argv[2]), os.path.abspath(sys.argv[3]))
    else:
        sys.exit(__doc__)
