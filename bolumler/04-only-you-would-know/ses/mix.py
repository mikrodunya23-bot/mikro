"""Part 4 ses karışımı -> seslendirme-mix.wav + zaman-cizelgesi.json"""
import json, subprocess, os
os.makedirs('islenmis', exist_ok=True)
lines = json.load(open('satirlar.json'))
PAUSE = {f"{i:02d}": .1 for i in range(1, 29)}
PAUSE.update({"01": .2, "03": .2, "04": .35, "06": .2, "07": .2, "09": .2, "13": .2, "14": .2, "16": .25, "17": .2, "19": .2, "23": .2, "25": .35, "26": .2, "27": .15, "28": 1.4})
FX = {"nar": "", "her": "", "twin": "aecho=0.8:0.6:45:0.18,"}
VT = {"nar": -17, "her": -17, "twin": -17}
TEMPO = "atempo=1.11"
def mean(f):
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(o.split("mean_volume:")[1].split("dB")[0])
def g(f, target): return round(10 ** ((target - mean(f)) / 20), 3)
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
t = 0.8; tl = []
for i, who, _, text in lines:
    out = f"islenmis/{i}.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"kirpik/{i}_{who}.wav", "-af", FX[who] + TEMPO, "-ac", "2", "-ar", "48000", out], check=True)
    d = dur(out); tl.append(dict(id=i, who=who, text=text, start=round(t, 3), end=round(t + d, 3), file=out)); t += d + PAUSE[i]
total = round(t, 2)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "kirpik/28_herlayer.wav", "-af", "aecho=0.8:0.6:45:0.18," + TEMPO, "-ac", "2", "-ar", "48000", "islenmis/28her.wav"], check=True)
json.dump(dict(total=total, segments=[{k: v for k, v in x.items() if k != "file"} for x in tl]), open('zaman-cizelgesi.json', 'w'), indent=1)
T = {x['id']: x for x in tl}
inputs, filt, labels = [], [], []
def add(f, delay, vol, extra="", loop=False):
    i = len(labels); inputs.extend((["-stream_loop", "-1"] if loop else []) + ["-i", f]); ms = int(delay * 1000)
    filt.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,{extra}volume={vol},adelay={ms}|{ms},atrim=0:{total}[a{i}]"); labels.append(f"[a{i}]")
for x in tl: add(x['file'], x['start'], g(x['file'], VT[x['who']]))
add("islenmis/28her.wav", T["28"]["start"], g("islenmis/28her.wav", -24))            # "kendisine ait olmayan ses": kadın fısıltısı altta
w0, w1 = T["09"]["start"] - .3, T["19"]["end"] + .3                                       # sıcak piyano bölümü
g0 = T["20"]["start"] - .4
add("sfx/muzik_fon.mp3", 0, g("sfx/muzik_fon.mp3", -33), f"afade=t=in:d=2,volume='if(between(t,{w0},{g0}),0.0,if(gte(t,{g0}),0.5,1))':eval=frame,")
add("sfx/muzik_sicak.mp3", w0, g("sfx/muzik_sicak.mp3", -29), f"atrim=0:{w1 - w0 + .6:.2f},afade=t=in:d=1.5,afade=t=out:st={w1 - w0 - .6:.2f}:d=1.2,")
add("sfx/muzik_gerilim.mp3", g0, g("sfx/muzik_gerilim.mp3", -30), f"atrim=0:{total - g0:.2f},afade=t=in:d=2,")
add("sfx/clock.mp3", 0.2, g("sfx/clock.mp3", -26), "afade=t=out:st=3.6:d=1.2,")
add("sfx/city.mp3", T["05"]["start"] - .3, g("sfx/city.mp3", -32), f"afade=t=in:d=1,afade=t=out:st={T['20']['start'] - T['05']['start']:.2f}:d=1,", loop=True)
add("sfx/heartbeat.mp3", T["07"]["start"], g("sfx/heartbeat.mp3", -28), "afade=t=out:st=3:d=1.5,")
add("sfx/hit.mp3", T["04"]["start"], g("sfx/hit.mp3", -26))
add("sfx/steps.mp3", T["21"]["start"] - .2, g("sfx/steps.mp3", -27), "afade=t=out:st=2.4:d=0.8,")
add("sfx/doorcreak.mp3", T["22"]["start"] - .1, g("sfx/doorcreak.mp3", -26))
add("sfx/lights.mp3", T["23"]["start"] - .05, g("sfx/lights.mp3", -24))
add("sfx/hit.mp3", T["25"]["end"] + .05, g("sfx/hit.mp3", -22))
add("sfx/lock.mp3", T["26"]["end"] - .3, g("sfx/lock.mp3", -21))
add("sfx/drone.mp3", T["26"]["start"], g("sfx/drone.mp3", -31), "afade=t=in:d=1,", loop=True)
add("sfx/riser.mp3", T["28"]["start"] - 1.6, g("sfx/riser.mp3", -27))
add("sfx/hit.mp3", T["28"]["end"] + .1, g("sfx/hit.mp3", -20))
filt.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0,afade=t=out:st={total - 1.0}:d=1.0,alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(["ffmpeg", "-y", "-v", "error"] + inputs + ["-filter_complex", ";".join(filt), "-map", "[out]", "-t", str(total), "-ar", "48000", "seslendirme-mix.wav"], check=True)
print("total", total)
