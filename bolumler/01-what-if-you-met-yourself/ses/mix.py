import json,subprocess,os
os.makedirs('islenmis',exist_ok=True)
segs=json.load(open('segments.json'))
use_v3={"08","11","14","15","22"}
FX={"nar":"","main":"",
    "twin":"aecho=0.8:0.6:40:0.15,",
    "whisper":"volume=2.2,aecho=0.8:0.5:25:0.1,",
    "phone":"highpass=f=350,lowpass=f=3200,acrusher=bits=10:mix=0.25,volume=1.4,"}
def mean(f):
    o=subprocess.run(["ffmpeg","-hide_banner","-i",f,"-af","volumedetect","-f","null","-"],capture_output=True,text=True).stderr
    return float(o.split("mean_volume:")[1].split("dB")[0])
def g(f,target): return round(10**((target-mean(f))/20),3)
def dur(f): return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
t=1.6  # footsteps intro
tl=[]
for s in segs:
    who=s['who']; src=f"parcalar/{s['id']}_{who}{'_v3' if s['id'] in use_v3 else ''}.mp3"
    out=f"islenmis/{s['id']}.wav"
    subprocess.run(["ffmpeg","-y","-v","error","-i",src,"-af",FX[who]+"aresample=48000","-ac","2",out],check=True)
    if s['id']=="16": t+=1.8   # ring starts before line
    d=dur(out); tl.append(dict(s,start=round(t,3),end=round(t+d,3),file=out)); t+=d+s['pause']
total=round(t+0.5,2)
json.dump(dict(total=total,segments=tl),open('zaman-cizelgesi.json','w'),indent=1)
T={x['id']:x for x in tl}
inputs=[];filt=[];labels=[]
def add(f,delay,vol,extra="",loop=False):
    i=len(labels)
    inputs.extend((["-stream_loop","-1"] if loop else [])+["-i",f])
    lab=f"a{i}"; ms=int(delay*1000)
    filt.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,{extra}volume={vol},adelay={ms}|{ms},atrim=0:{total}[{lab}]")
    labels.append(f"[{lab}]")
VT={'nar':-17,'main':-17,'twin':-17,'whisper':-18,'phone':-18}
for x in tl: add(x['file'],x['start'],g(x['file'],VT[x['who']]))
add("sfx/rain.mp3",0,g("sfx/rain.mp3",-33),"afade=t=in:d=1.5,",loop=True)
add("sfx/drone.mp3",4,g("sfx/drone.mp3",-34),"afade=t=in:d=6,",loop=True)
add("sfx/steps.mp3",0,g("sfx/steps.mp3",-27),"afade=t=out:st=4.5:d=1.5,")
add("sfx/hit.mp3",T["06"]["end"]+0.15,g("sfx/hit.mp3",-22))
add("sfx/hit.mp3",T["15"]["end"]+0.2,g("sfx/hit.mp3",-20))
add("sfx/hit.mp3",T["23"]["start"]+0.3,g("sfx/hit.mp3",-22))
ring_st=T["16"]["start"]-1.8; ring_len=T["18"]["start"]+0.6-ring_st
add("sfx/ring.mp3",ring_st,g("sfx/ring.mp3",-22),f"atrim=0:{ring_len:.2f},afade=t=out:st={ring_len-0.4:.2f}:d=0.4,",loop=True)
add("sfx/whoosh.mp3",T["20"]["start"]-0.8,g("sfx/whoosh.mp3",-26))
filt.append("".join(labels)+f"amix=inputs={len(labels)}:normalize=0,afade=t=out:st={total-1.5}:d=1.5,alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(["ffmpeg","-y","-v","error"]+inputs+["-filter_complex",";".join(filt),"-map","[out]","-t",str(total),"-ar","48000","seslendirme-mix.wav"],check=True)
print("total",total)
