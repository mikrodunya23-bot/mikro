"""Part 6 (final) ses karışımı -> seslendirme-mix.wav + zaman-cizelgesi.json"""
import json, subprocess, os
os.makedirs('islenmis', exist_ok=True)
lines = json.load(open('satirlar.json'))
PAUSE = {f"{i:02d}": .15 for i in range(1, 32)}
PAUSE.update({"01": .2, "03": .2, "04": .3, "06": .3, "09": .2, "11": .1, "12": .2, "13": 1.3, "15": .3, "18": .3, "20": .2, "21": .7, "23": .3, "24": .2, "25": .35, "26": .5, "27": .4, "28": .3, "29": .3, "30": .4, "31": 3.6})
FX = {"nar": "", "mom": "", "twin": "aecho=0.8:0.6:40:0.15,", "refl": "lowpass=f=3000,aecho=0.8:0.6:35:0.2,"}
VT = {"nar": -17, "mom": -17, "twin": -16, "refl": -17}
TEMPO = "atempo=1.05"
def mean(f):
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(o.split("mean_volume:")[1].split("dB")[0])
def g(f, target): return round(10 ** ((target - mean(f)) / 20), 3)
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
t = 0.7; tl = []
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
crash = T["12"]["start"]
wake0, wake1 = T["14"]["start"] - .3, T["21"]["end"] + .6
bath = T["22"]["start"] - .2
# bölüm 1: gerilim (CRASH'e kadar)
add("sfx/muzik_gerilim.mp3", 0, g("sfx/muzik_gerilim.mp3", -27), f"afade=t=in:d=1,atrim=0:{crash + .1:.2f},afade=t=out:st={crash - .2:.2f}:d=0.3,")
add("sfx/screams.mp3", T["04"]["start"], g("sfx/screams.mp3", -27), "afade=t=in:d=0.5,afade=t=out:st=4:d=1,")
add("sfx/hit.mp3", T["06"]["start"], g("sfx/hit.mp3", -24))
add("sfx/glasscrack.mp3", T["07"]["start"] - .1, g("sfx/glasscrack.mp3", -24))
add("sfx/riser.mp3", crash - 1.6, g("sfx/riser.mp3", -26))
add("sfx/shatter.mp3", crash - .05, g("sfx/shatter.mp3", -17))
# bölüm 2: sıcak sabah
add("sfx/morning.mp3", wake0, g("sfx/morning.mp3", -33), f"afade=t=in:d=1.5,atrim=0:{wake1 - wake0 + 1:.2f},afade=t=out:st={wake1 - wake0 - .5:.2f}:d=1.2,", loop=True)
add("sfx/muzik_sicak.mp3", wake0, g("sfx/muzik_sicak.mp3", -28), f"afade=t=in:d=2,atrim=0:{wake1 - wake0 + 1:.2f},afade=t=out:st={wake1 - wake0 - .4:.2f}:d=1.2,")
# bölüm 3: banyo
add("sfx/drip.mp3", bath, g("sfx/drip.mp3", -32), "afade=t=in:d=0.5,", loop=True)
add("sfx/muzik_fon.mp3", bath, g("sfx/muzik_fon.mp3", -34), "afade=t=in:d=2,")
add("sfx/drone.mp3", T["27"]["start"] - .3, g("sfx/drone.mp3", -30), "afade=t=in:d=1.5,", loop=True)
add("sfx/hit.mp3", T["27"]["end"] + .05, g("sfx/hit.mp3", -25))
add("sfx/knock.mp3", T["29"]["start"] - .1, g("sfx/knock.mp3", -21))
add("sfx/riser.mp3", T["31"]["start"] - 1.5, g("sfx/riser.mp3", -27))
add("sfx/endsting.mp3", T["31"]["end"] + .25, g("sfx/endsting.mp3", -18))
filt.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0,afade=t=out:st={total - 1.2}:d=1.2,alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(["ffmpeg", "-y", "-v", "error"] + inputs + ["-filter_complex", ";".join(filt), "-map", "[out]", "-t", str(total), "-ar", "48000", "seslendirme-mix.wav"], check=True)
print("total", total)
