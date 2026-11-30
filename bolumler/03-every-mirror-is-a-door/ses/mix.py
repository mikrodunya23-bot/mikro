"""Part 3 ses karışımı -> seslendirme-mix.wav + zaman-cizelgesi.json"""
import json, subprocess, os
os.makedirs('islenmis', exist_ok=True)
lines = json.load(open('satirlar.json'))
PAUSE = {k: .15 for k in [f"{i:02d}" for i in range(1, 28)]}
PAUSE.update({"02": .1, "03": .35, "05": .25, "06": .3, "08": .25, "11": .45, "13": .25, "16": .45, "18": .45, "20": .2, "21": .9, "23": .5, "24": .3, "26": .25, "27": 1.8})
FX = {"nar": "", "main": "", "phone": "highpass=f=320,lowpass=f=3300,acrusher=bits=11:mix=0.2,"}
VT = {"nar": -17, "main": -17, "phone": -18}
def mean(f):
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(o.split("mean_volume:")[1].split("dB")[0])
def g(f, target): return round(10 ** ((target - mean(f)) / 20), 3)
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
t = 0.9; tl = []
for i, who, _, text in lines:
    out = f"islenmis/{i}.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"kirpik/{i}_{who}.wav", "-af", FX[who] + "atempo=1.08", "-ac", "2", "-ar", "48000", out], check=True)
    if i == "04": t += 0.5
    d = dur(out); tl.append(dict(id=i, who=who, text=text, start=round(t, 3), end=round(t + d, 3), file=out)); t += d + PAUSE[i]
total = round(t, 2)
json.dump(dict(total=total, segments=[{k: v for k, v in x.items() if k != "file"} for x in tl]), open('zaman-cizelgesi.json', 'w'), indent=1)
T = {x['id']: x for x in tl}
inputs, filt, labels = [], [], []
def add(f, delay, vol, extra="", loop=False):
    i = len(labels); inputs.extend((["-stream_loop", "-1"] if loop else []) + ["-i", f]); ms = int(delay * 1000)
    filt.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,{extra}volume={vol},adelay={ms}|{ms},atrim=0:{total}[a{i}]"); labels.append(f"[a{i}]")
for x in tl: add(x['file'], x['start'], g(x['file'], VT[x['who']]))
s0, s1 = T["21"]["start"] - .1, T["22"]["start"]            # "Silence." — müzik susar
duck = f"volume='if(between(t,{s0},{s1}),0.08,1)':eval=frame,"
add("sfx/rain.mp3", 0, g("sfx/rain.mp3", -34), "afade=t=in:d=1," + duck, loop=True)
add("sfx/sirens.mp3", 0, g("sfx/sirens.mp3", -27), "afade=t=in:d=0.5,afade=t=out:st=4.5:d=1.5,")
add("sfx/run.mp3", T["02"]["start"] - .1, g("sfx/run.mp3", -26), f"afade=t=out:st={T['03']['end'] - T['02']['start'] - .4:.2f}:d=0.6,")
ts = T["07"]["start"] - .5
add("sfx/muzik_fon.mp3", 0, g("sfx/muzik_fon.mp3", -33), "afade=t=in:d=2," + f"volume='if(gte(t,{ts}),0.55,1)':eval=frame," + duck)
add("sfx/muzik_gerilim.mp3", ts, g("sfx/muzik_gerilim.mp3", -30), f"atrim=0:{s0 - ts + .3:.2f},afade=t=in:d=2,afade=t=out:st={s0 - ts - .2:.2f}:d=0.4,")
rs = T["04"]["start"] - .45; rl = T["06"]["end"] + .2 - rs
add("sfx/ring.mp3", rs, g("sfx/ring.mp3", -23), f"atrim=0:{rl:.2f},afade=t=out:st={rl - .3:.2f}:d=0.3,", loop=True)
add("sfx/glitch.mp3", T["07"]["start"] - .3, g("sfx/glitch.mp3", -27))
add("sfx/hit.mp3", T["11"]["end"] + .05, g("sfx/hit.mp3", -23))
add("sfx/riser.mp3", T["16"]["start"] - 1.5, g("sfx/riser.mp3", -28))
add("sfx/hit.mp3", T["17"]["end"] + .05, g("sfx/hit.mp3", -24))
add("sfx/drone.mp3", s1, g("sfx/drone.mp3", -30), "afade=t=in:d=1.5,", loop=True)
add("sfx/knock.mp3", T["23"]["start"] - .2, g("sfx/knock.mp3", -22))
add("sfx/riser.mp3", T["26"]["start"] - .6, g("sfx/riser.mp3", -27))
add("sfx/scream.mp3", T["27"]["end"] + .05, g("sfx/scream.mp3", -21))
add("sfx/hit.mp3", T["27"]["end"] + .1, g("sfx/hit.mp3", -21))
filt.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0,afade=t=out:st={total - 1.0}:d=1.0,alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(["ffmpeg", "-y", "-v", "error"] + inputs + ["-filter_complex", ";".join(filt), "-map", "[out]", "-t", str(total), "-ar", "48000", "seslendirme-mix.wav"], check=True)
print("total", total)
