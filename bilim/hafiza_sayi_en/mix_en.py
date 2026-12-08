#!/usr/bin/env python3
"""Mixes the local narration (espeak-ng/mbrola) + local sfx (ffmpeg-synthesized tones) into mix.wav.
Cue placement is derived purely from timing_en.json, so it stays in sync with scene_en.js automatically."""
import json, os, subprocess
import numpy as np
D = os.path.dirname(os.path.abspath(__file__))
SR = 48000
TM = json.load(open(f"{D}/timing_en.json"))
L, M = TM["lines"], TM["marks"]
TOTAL = TM["total"]
N = int(round(TOTAL * SR)) + SR


def load(path):
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"])
    return np.frombuffer(raw, dtype=np.float32)


def place(buf, a, t, gain=1.0):
    i = int(round(t * SR))
    if i >= len(buf):
        return
    j = min(len(buf), i + len(a))
    buf[i:j] += a[: j - i] * gain


out = np.zeros(N, dtype=np.float32)

# narration lines
for lid, info in L.items():
    place(out, load(f"{D}/vo/{lid}.wav"), info["t"], 1.0)

# countdown ticks (3 per round, 0.35s apart, starting at each round's t_cdN mark)
tick = [load(f"{D}/sfx/tick3.wav"), load(f"{D}/sfx/tick2.wav"), load(f"{D}/sfx/tick1.wav")]
for key in ("t_cd1", "t_cd2", "t_cd3"):
    t0 = M[key]
    for i, snd in enumerate(tick):
        place(out, snd, t0 + i * .35, 1.0)

# reveal "ding" right as each reveal line starts
ding = load(f"{D}/sfx/reveal.wav")
for key in ("t_r1_reveal", "t_r2_reveal", "t_r3_reveal"):
    place(out, ding, M[key] - .05, 1.0)

# soft whoosh at round transitions (badge 2 / badge 3) and the fact card
whoosh = load(f"{D}/sfx/whoosh.wav")
for key in ("t_badge2", "t_badge3", "t_fact", "t_cta", "t_tease"):
    place(out, whoosh, M[key] - .05, .8)

peak = np.abs(out).max()
print("peak before limit", round(float(peak), 3))
out = np.tanh(out * 1.05) / np.tanh(1.05)
out = out[: int(TOTAL * SR)]

tmp = f"{D}/mix_raw.f32"
out.astype(np.float32).tofile(tmp)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", tmp,
                 "-af", "pan=stereo|c0=c0|c1=c0,loudnorm=I=-15:TP=-1.5:LRA=11",
                 "-ar", str(SR), f"{D}/mix.wav"], check=True)
os.remove(tmp)
print("mix.wav", round(TOTAL, 2), "s")
