#!/usr/bin/env python3
"""Local, offline narration via espeak-ng + mbrola (no external API, no cost) and a few
synthesized sound cues via ffmpeg lavfi. Writes vo/<id>.wav and sfx/<id>.wav, plus durations.json."""
import csv, json, os, subprocess
D = os.path.dirname(os.path.abspath(__file__))
VOICE = "mb-us3"  # local mbrola male voice shipped with espeak-ng (offline, free)

LINES = [
    ("hook", 158, "Think your memory is strong? Let's put it to the test."),
    ("r1_intro", 160, "Round one. Four digits. Memorize them now."),
    ("r1_recall", 158, "Now... recall them."),
    ("r1_reveal", 138, "The answer was... seven, four, one, nine."),
    ("r2_intro", 160, "Round two. Six digits. Getting harder."),
    ("r2_recall", 158, "Recall time."),
    ("r2_reveal", 136, "It was... three, eight, zero, five, two, six."),
    ("r3_intro", 160, "Round three. Nine digits. Most people fail right here."),
    ("r3_recall", 158, "Try to remember all nine."),
    ("r3_reveal", 132, "The answer... six, one, four, nine, seven, two, zero, eight, three."),
    ("fact", 160, "Here's the science. The average person can only hold about seven, "
                  "plus or minus two, digits in short term memory. It's called Miller's "
                  "Magic Number Seven, from nineteen fifty six."),
    ("cta", 160, "So... which round tripped you up? Let us know in the comments."),
    ("tease", 160, "Next up: the color memory test. Follow so you don't miss it."),
]

os.makedirs(f"{D}/vo", exist_ok=True)
os.makedirs(f"{D}/sfx", exist_ok=True)
durs = {}
for id_, rate, text in LINES:
    raw = f"{D}/vo/{id_}_raw.wav"
    dst = f"{D}/vo/{id_}.wav"
    subprocess.run(["espeak-ng", "-v", VOICE, "-s", str(rate), "-a", "180", text, "-w", raw], check=True)
    # clean up: trim silence, normalize loudness, resample to 48k mono
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", raw, "-af",
                     "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                     "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                     "apad=pad_dur=0.08,loudnorm=I=-16:TP=-1.5", "-ar", "48000", "-ac", "1", dst], check=True)
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
                                          "format=duration", "-of", "csv=p=0", dst]))
    durs[id_] = round(dur, 3)
    print(id_, rate, round(dur, 2), text[:40], flush=True)

json.dump(durs, open(f"{D}/vo_durations.json", "w"), indent=1)

# --- a few simple, fully local sound cues (ffmpeg lavfi tone/noise generators, no API) ---
def tone(path, freq, dur, vol=0.5, fade=0.03):
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "lavfi",
                     "-i", f"sine=frequency={freq}:duration={dur}:sample_rate=48000",
                     "-af", f"afade=t=in:d={fade},afade=t=out:st={dur - fade}:d={fade},volume={vol}",
                     "-ac", "1", path], check=True)

def chime(path, f1, f2, dur=0.35, vol=0.45):
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "lavfi",
                     "-i", f"sine=frequency={f1}:duration={dur}", "-f", "lavfi",
                     "-i", f"sine=frequency={f2}:duration={dur}",
                     "-filter_complex",
                     f"[0]afade=t=out:st={dur*0.4}:d={dur*0.6}[a];"
                     f"[1]adelay={int(dur*1000*0.35)}|{int(dur*1000*0.35)},afade=t=out:st={dur*0.5}:d={dur*0.5}[b];"
                     f"[a][b]amix=inputs=2:normalize=0,volume={vol}",
                     "-ac", "1", path], check=True)

def whoosh(path, dur=0.22, vol=0.35):
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "lavfi",
                     "-i", f"anoisesrc=d={dur}:c=pink:r=48000",
                     "-af", f"lowpass=f=2200,highpass=f=300,afade=t=in:d=0.02,afade=t=out:st={dur - 0.06}:d=0.06,volume={vol}",
                     "-ac", "1", path], check=True)

tone(f"{D}/sfx/tick3.wav", 740, 0.11, 0.4)
tone(f"{D}/sfx/tick2.wav", 830, 0.11, 0.4)
tone(f"{D}/sfx/tick1.wav", 930, 0.14, 0.45)
chime(f"{D}/sfx/ding.wav", 880, 1320)
chime(f"{D}/sfx/reveal.wav", 660, 990, 0.4, 0.5)
whoosh(f"{D}/sfx/whoosh.wav")
print("sfx done")
