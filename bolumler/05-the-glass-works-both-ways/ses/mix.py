"""Part 5 ses karışımı -> seslendirme-mix.wav + zaman-cizelgesi.json"""
import json, subprocess, os
os.makedirs('islenmis', exist_ok=True)
lines = json.load(open('satirlar.json'))
PAUSE = {f"{i:02d}": .15 for i in range(1, 27)}
PAUSE.update({"01": .35, "03": .3, "05": .3, "07": .4, "09": .3, "11": .4, "12": .2, "15": .45, "17": .15, "19": .5, "20": .35, "22": .3, "23": .45, "24": .1, "25": .3, "26": 1.8})
FX = {"nar": "", "main": "",
      "twin": "aecho=0.8:0.7:70|140|230:0.45|0.32|0.2,",                                   # her duvardan gelen ses
      "tom": "lowpass=f=2600,highpass=f=200,aecho=0.8:0.5:25:0.15,"}                       # camın arkasından boğuk fısıltı
VT = {"nar": -17, "main": -17, "twin": -17, "tom": -18}
TEMPO = "atempo=1.06"
def mean(f):
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(o.split("mean_volume:")[1].split("dB")[0])
def g(f, target): return round(10 ** ((target - mean(f)) / 20), 3)
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
t = 0.9; tl = []
for i, who, _, text in lines:
    out = f"islenmis/{i}.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"kirpik/{i}_{who}.wav", "-af", FX[who] + TEMPO, "-ac", "2", "-ar", "48000", out], check=True)
    d = dur(out); tl.append(dict(id=i, who=who, text=text, start=round(t, 3), end=round(t + d, 3), file=out)); t += d + PAUSE[i]
total = round(t, 2)
json.dump(dict(total=total, segments=[{k: v for k, v in x.items() if k != "file"} for x in tl]), open('zaman-cizelgesi.json', 'w'), indent=1)
T = {x['id']: x for x in tl}
inputs, filt, labels = [], [], []
def add(f, delay, vol, extra="", loop=False):
    i = len(labels); inputs.extend((["-stream_loop", "-1"] if loop else []) + ["-i", f]); ms = int(delay * 1000)
    filt.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,{extra}volume={vol},adelay={ms}|{ms},atrim=0:{total}[a{i}]"); labels.append(f"[a{i}]")
for x in tl: add(x['file'], x['start'], g(x['file'], VT[x['who']]))
gs = T["10"]["start"] - .4
add("sfx/roomtone.mp3", 0, g("sfx/roomtone.mp3", -36), "afade=t=in:d=1.5,", loop=True)
add("sfx/muzik_fon.mp3", 0, g("sfx/muzik_fon.mp3", -34), f"afade=t=in:d=2,volume='if(gte(t,{gs}),0.5,1)':eval=frame,")
add("sfx/muzik_gerilim.mp3", gs, g("sfx/muzik_gerilim.mp3", -30), f"atrim=0:{total - gs:.2f},afade=t=in:d=2,afade=t=out:st={T['26']['end'] - gs - .2:.2f}:d=0.4,")
add("sfx/heartbeat.mp3", T["02"]["start"], g("sfx/heartbeat.mp3", -25), "afade=t=out:st=4.5:d=1.5,")
add("sfx/heartbeat.mp3", T["20"]["start"], g("sfx/heartbeat.mp3", -24), "afade=t=in:d=0.5,", loop=False)
add("sfx/glassrub.mp3", T["08"]["start"] - .1, g("sfx/glassrub.mp3", -27), "afade=t=out:st=3.5:d=1,")
add("sfx/crack.mp3", T["11"]["start"] - .15, g("sfx/crack.mp3", -22))
add("sfx/riser.mp3", T["15"]["start"] - 1.4, g("sfx/riser.mp3", -28))
add("sfx/footsteps.mp3", T["20"]["start"] - .1, g("sfx/footsteps.mp3", -24), f"atrim=0:{T['23']['start'] - T['20']['start'] + .2:.2f},afade=t=out:st={T['23']['start'] - T['20']['start'] - .3:.2f}:d=0.5,")
add("sfx/breath.mp3", T["23"]["start"], g("sfx/breath.mp3", -25), "afade=t=out:st=2.5:d=1,")
add("sfx/drone.mp3", T["20"]["start"], g("sfx/drone.mp3", -31), f"afade=t=in:d=1,atrim=0:{T['26']['end'] - T['20']['start'] + .1:.2f},", loop=True)
add("sfx/eyes.mp3", T["26"]["end"] + .05, g("sfx/eyes.mp3", -18))
add("sfx/hit.mp3", T["26"]["end"] + .1, g("sfx/hit.mp3", -21))
filt.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0,afade=t=out:st={total - 1.0}:d=1.0,alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(["ffmpeg", "-y", "-v", "error"] + inputs + ["-filter_complex", ";".join(filt), "-map", "[out]", "-t", str(total), "-ar", "48000", "seslendirme-mix.wav"], check=True)
print("total", total)
