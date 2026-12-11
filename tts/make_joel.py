"""English VO for WHAT IF EP001 V2: ElevenLabs voice Joel through the Vibi gateway.

Usage: python tts/make_joel.py [line numbers...]   (default: all 13)
Reads the key from tts/.vibi_key (never printed). Writes tts/joel/NN.mp3.
Fails loudly if the voice is not available; never falls back to another voice.
"""
import json
import os
import sys
import subprocess
import time

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = "https://api.vibi.pro/v1"
VOICE = "Xju4Klbc1r0SkckSAl5Q"  # Joel (mandatory)
MODEL = os.environ.get("JOEL_MODEL", "eleven_multilingual_v2")
SETTINGS = {
    "stability": float(os.environ.get("JOEL_STAB", 0.45)),
    "similarity_boost": 0.80,
    "style": float(os.environ.get("JOEL_STYLE", 0.25)),
    "use_speaker_boost": True,
    "speed": float(os.environ.get("JOEL_SPEED", 1.1)),
}
OUT = os.path.join(HERE, os.environ.get("JOEL_OUT", "joel"))


def lines():
    p = os.path.join(HERE, "..", "deliverables", "v2", "script_v3_en.txt")
    out = {}
    for ln in open(p, encoding="utf-8"):
        ln = ln.strip()
        if ln[:2].isdigit():
            out[int(ln[:2])] = ln[3:].strip()
    return out


def curl(cfg, url):
    r = subprocess.run(["curl", "-s", "-L", "--max-time", "120", "-K", "-", url], input=cfg.encode(), capture_output=True)
    if r.returncode != 0:
        sys.exit(f"curl failed {r.returncode} on {url}")
    return r.stdout


def tts(text, prev=None, nxt=None):
    key = open(os.path.join(HERE, ".vibi_key"), encoding="ascii").read().strip()
    body = {"text": text, "model_id": MODEL, "language_code": "en", "voice_settings": SETTINGS}
    if prev:
        body["previous_text"] = prev
    if nxt:
        body["next_text"] = nxt
    # call through curl; the key goes in on stdin (curl -K -), never on the command line
    cfg = 'header = "xi-api-key: ' + key + '"' + chr(10)
    tmp = os.path.join(OUT, "_resp.bin")
    r = subprocess.run(
        ["curl", "-s", "--max-time", "180", "-K", "-", "-X", "POST",
         "-H", "Content-Type: application/json", "-H", "Accept: audio/mpeg",
         "-o", tmp, "-w", "%{http_code} %{content_type}", "--data-binary", json.dumps(body),
         f"{BASE}/text-to-speech/{VOICE}?output_format=mp3_44100_192"],
        input=cfg.encode(), capture_output=True,
    )
    code, _, ctype = r.stdout.decode(errors="replace").partition(" ")
    data = open(tmp, "rb").read() if os.path.exists(tmp) else b""
    if code == "202":  # queued job: wait for it, then fetch the audio
        job = json.loads(data)["id"]
        for _ in range(90):
            time.sleep(2)
            info = json.loads(curl(cfg, f"{BASE}/history/{job}"))
            if info["status"] == "completed":
                break
            if info["status"] in ("failed", "error"):
                sys.exit(f"Vibi job failed: {info.get('error')} {info.get('detail_error')}")
        else:
            sys.exit("Vibi job timed out")
        name = info.get("metadata", {}).get("voice_name", "")
        if info.get("voice_id") != VOICE or "Joel" not in name:
            sys.exit(f"wrong voice returned: {info.get('voice_id')} {name}")
        data, ctype, code = curl(cfg, info["result"]["audio_url"]), "audio/mpeg", "200"
        json.dump({k: v for k, v in info.items() if k != "user_id"}, open(os.path.join(OUT, f"_job_{job}.json"), "w"), indent=1)
    if os.path.exists(tmp):
        os.remove(tmp)
    if r.returncode != 0 or code != "200" or "audio" not in ctype or len(data) < 1000:
        sys.exit(f"Vibi error {code} {ctype} (curl {r.returncode}): {data[:400].decode(errors='replace')}")
    return data


if __name__ == "__main__":
    L = lines()
    want = [int(a) for a in sys.argv[1:]] or sorted(L)
    os.makedirs(OUT, exist_ok=True)
    for n in want:
        audio = tts(L[n], L.get(n - 1), L.get(n + 1))
        with open(os.path.join(OUT, f"{n:02d}.mp3"), "wb") as f:
            f.write(audio)
        print(n, len(audio), "bytes")
