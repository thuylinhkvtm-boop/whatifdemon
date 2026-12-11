"""5 male American ElevenLabs voices (via Vibi) reading the same excerpt, for picking a narrator.

Run: python tts/voice_samples_v2.py
Writes tts/samples-v2/<n>_<Name>.mp3. Each job's returned voice id and name are checked.
"""
import json
import os
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = "https://api.vibi.pro/v1"
OUT = os.path.join(HERE, "samples-v2")
# ElevenLabs premade voices, male, American accent
VOICES = [
    ("Brian", "nPczCjzI2devNBz1zQrb"),  # deep, resonant narrator
    ("Adam", "pNInz6obpgDQGcFmaJgB"),  # dominant, firm
    ("Liam", "TX3LPaxmHKxFdv7VOQHJ"),  # young, energetic
    ("Josh", "TxGEqnHWrfWFTfGW9XjX"),  # young, deep, dramatic
    ("Chris", "iP95p4xoKVk53GoZ742B"),  # casual, natural
]
TEXT = ("What if Muzan turned Tanjiro into a demon instead of Nezuko? "
        "But everything changed aboard the Mugen Train. "
        "Akaza punched straight through Tanjiro's stomach, only to watch the wound heal instantly. "
        "Except this time, the demon he needed to devour was hunting him.")
SETTINGS = {"stability": 0.4, "similarity_boost": 0.8, "style": 0.35, "use_speaker_boost": True, "speed": 1.1}


def curl(cfg, args):
    r = subprocess.run(["curl", "-s", "-L", "--max-time", "180", "-K", "-"] + args, input=cfg.encode(), capture_output=True)
    if r.returncode != 0:
        raise RuntimeError(f"curl failed {r.returncode}")
    return r.stdout


def make(cfg, name, vid):
    body = {"text": TEXT, "model_id": "eleven_multilingual_v2", "language_code": "en", "voice_settings": SETTINGS}
    tmp = os.path.join(OUT, "_resp.bin")
    code = curl(cfg, ["-X", "POST", "-H", "Content-Type: application/json", "-o", tmp, "-w", "%{http_code}",
                      "--data-binary", json.dumps(body), f"{BASE}/text-to-speech/{vid}?output_format=mp3_44100_192"]).decode()
    data = open(tmp, "rb").read()
    os.remove(tmp)
    got = ""
    if code == "202":
        job = json.loads(data)["id"]
        for _ in range(90):
            time.sleep(2)
            info = json.loads(curl(cfg, [f"{BASE}/history/{job}"]))
            if info["status"] == "completed":
                break
            if info["status"] in ("failed", "error"):
                return f"job failed: {info.get('error')} {info.get('detail_error')}"
        else:
            return "timed out"
        got = info.get("metadata", {}).get("voice_name", "")
        if info.get("voice_id") != vid or name.lower() not in got.lower():
            return f"wrong voice returned: {info.get('voice_id')} {got}"
        data, code = curl(cfg, [info["result"]["audio_url"]]), "200"
    if code != "200" or len(data) < 1000:
        return f"error {code}: {data[:300].decode(errors='replace')}"
    with open(os.path.join(OUT, f"{VOICES.index((name, vid)) + 1}_{name}.mp3"), "wb") as f:
        f.write(data)
    return f"ok ({got})"


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    key = open(os.path.join(HERE, ".vibi_key"), encoding="ascii").read().strip()
    cfg = 'header = "xi-api-key: ' + key + '"' + chr(10)
    for name, vid in VOICES:
        print(name, make(cfg, name, vid), flush=True)
    sys.exit(0)
