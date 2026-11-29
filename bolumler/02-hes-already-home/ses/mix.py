"""Part 2 ses karışımı: satırlar + müzik + efektler -> seslendirme-mix.wav ve zaman-cizelgesi.json"""
import json, subprocess, os
os.makedirs('islenmis', exist_ok=True)
lines = json.load(open('satirlar.json'))
PAUSE = {"01": .25, "02": .25, "03": .35, "04": .2, "05": .9, "06": .3, "07": .1, "08": .45, "09": .2, "10": .45, "11": .2, "12": .2,
         "13": .35, "14": .25, "15": .55, "16": .35, "17": .2, "18": .35, "19": .15, "20": .45, "21": .2, "22": .5, "23": .05, "24": .1, "25": 1.6}
FX = {"nar": "", "main": "", "mom": "", "twin": "aecho=0.8:0.6:40:0.12,"}
VT = {"nar": -17, "main": -17, "mom": -17, "twin": -18}
def mean(f):
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(o.split("mean_volume:")[1].split("dB")[0])
def g(f, target): return round(10 ** ((target - mean(f)) / 20), 3)
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
t = 0.8; tl = []
for i, who, _, text in lines:
    out = f"islenmis/{i}.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"kirpik/{i}_{who}.wav", "-af", FX[who] + "atempo=1.04", "-ac", "2", "-ar", "48000", out], check=True)
    d = dur(out); tl.append(dict(id=i, who=who, text=text, start=round(t, 3), end=round(t + d, 3), file=out)); t += d + PAUSE[i]
total = round(t, 2)
json.dump(dict(total=total, segments=[{k: v for k, v in x.items() if k != "file"} for x in tl]), open('zaman-cizelgesi.json', 'w'), indent=1)
T = {x['id']: x for x in tl}
inputs, filt, labels = [], [], []
def add(f, delay, vol, extra="", loop=False):
    i = len(labels); inputs.extend((["-stream_loop", "-1"] if loop else []) + ["-i", f]); ms = int(delay * 1000)
    filt.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,{extra}volume={vol},adelay={ms}|{ms},atrim=0:{total}[a{i}]"); labels.append(f"[a{i}]")
for x in tl: add(x['file'], x['start'], g(x['file'], VT[x['who']]))
calm_end = T["05"]["end"] + .1
add("sfx/morning.mp3", 0, g("sfx/morning.mp3", -32), f"afade=t=in:d=1,afade=t=out:st={calm_end:.2f}:d=0.3,", loop=True)
ts = T["11"]["start"] - .5
add("sfx/muzik_fon.mp3", 0, g("sfx/muzik_fon.mp3", -33), f"afade=t=in:d=3,volume='if(gte(t,{ts}),0.5,1)':eval=frame,")
add("sfx/muzik_gerilim.mp3", ts, g("sfx/muzik_gerilim.mp3", -29), f"atrim=0:{total - ts:.2f},afade=t=in:d=2,")
add("sfx/mug.mp3", T["05"]["end"] + .05, g("sfx/mug.mp3", -19))
add("sfx/riser.mp3", T["14"]["start"] - 1.6, g("sfx/riser.mp3", -27))
add("sfx/hit.mp3", T["14"]["end"] + .05, g("sfx/hit.mp3", -22))
add("sfx/door.mp3", T["16"]["start"] + .1, g("sfx/door.mp3", -22))
add("sfx/bags.mp3", T["17"]["start"] + .2, g("sfx/bags.mp3", -27))
add("sfx/hit.mp3", T["22"]["end"] + .05, g("sfx/hit.mp3", -23))
add("sfx/drone.mp3", T["23"]["start"] - .3, g("sfx/drone.mp3", -31), "afade=t=in:d=1,", loop=True)
add("sfx/hit.mp3", T["25"]["end"] + .1, g("sfx/hit.mp3", -20))
filt.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0,afade=t=out:st={total - 1.2}:d=1.2,alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(["ffmpeg", "-y", "-v", "error"] + inputs + ["-filter_complex", ";".join(filt), "-map", "[out]", "-t", str(total), "-ar", "48000", "seslendirme-mix.wav"], check=True)
print("total", total)
