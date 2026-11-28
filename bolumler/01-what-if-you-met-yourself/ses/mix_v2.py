import json,subprocess,os,glob
os.makedirs('v2/islenmis',exist_ok=True)
lines=json.load(open('v2/satirlar.json'))
orig={s['id']:s['text'] for s in json.load(open('segments.json'))}
PAUSE={"01":.2,"02":.1,"03":.15,"04":.3,"05":.5,"06":.6,"07":.05,"08":.25,"09":.05,"10":.05,"11":.2,"12":.2,"13":.1,"14":.15,"15":.7,"16":.1,"17":.1,"18":.05,"19":.35,"20":.15,"21":.3,"22":.45,"23":1.2}
FX={"nar":"","main":"","twin":"aecho=0.8:0.6:40:0.12,","whisper":"volume=1.6,aecho=0.8:0.5:25:0.08,","phone":"highpass=f=350,lowpass=f=3200,acrusher=bits=10:mix=0.25,"}
def mean(f):
    o=subprocess.run(["ffmpeg","-hide_banner","-i",f,"-af","volumedetect","-f","null","-"],capture_output=True,text=True).stderr
    return float(o.split("mean_volume:")[1].split("dB")[0])
def g(f,target): return round(10**((target-mean(f))/20),3)
def dur(f): return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
t=0.7; tl=[]
for i,who,_ in lines:
    src=f"v2/kirpik/{i}_{who}.wav"; out=f"v2/islenmis/{i}.wav"
    subprocess.run(["ffmpeg","-y","-v","error","-i",src,"-af",FX[who]+"atempo=1.07","-ac","2","-ar","48000",out],check=True)
    if i=="16": t+=0.8
    d=dur(out); tl.append(dict(id=i,who=who,text=orig[i],start=round(t,3),end=round(t+d,3),file=out)); t+=d+PAUSE[i]
total=round(t,2)
json.dump(dict(total=total,segments=tl),open('zaman-cizelgesi-v2.json','w'),indent=1)
T={x['id']:x for x in tl}
inputs=[];filt=[];labels=[]
def add(f,delay,vol,extra="",loop=False):
    i=len(labels); inputs.extend((["-stream_loop","-1"] if loop else [])+["-i",f])
    ms=int(delay*1000)
    filt.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,{extra}volume={vol},adelay={ms}|{ms},atrim=0:{total}[a{i}]"); labels.append(f"[a{i}]")
VT={'nar':-17,'main':-17,'twin':-17,'whisper':-18,'phone':-18}
for x in tl: add(x['file'],x['start'],g(x['file'],VT[x['who']]))
ts,te=T["05"]["start"]-.8, T["15"]["end"]+.8   # gerilim bölümü
fon=g("sfx/muzik_fon.mp3",-31)
add("sfx/muzik_fon.mp3",0,fon,f"afade=t=in:d=2,volume='if(between(t,{ts},{te}),0.45,1)':eval=frame,")
add("sfx/muzik_gerilim.mp3",ts,g("sfx/muzik_gerilim.mp3",-29),f"atrim=0:{te-ts+1:.2f},afade=t=in:d=1.5,afade=t=out:st={te-ts-0.3:.2f}:d=1.3,")
add("sfx/rain.mp3",0,g("sfx/rain.mp3",-35),"afade=t=in:d=1.5,",loop=True)
fs=T["20"]["start"]-.5
add("sfx/drone.mp3",fs,g("sfx/drone.mp3",-31),"afade=t=in:d=2,",loop=True)
add("sfx/steps.mp3",0,g("sfx/steps.mp3",-28),"afade=t=out:st=3.2:d=1.2,")
add("sfx/hit.mp3",T["06"]["end"]+.1,g("sfx/hit.mp3",-22))
add("sfx/hit.mp3",T["11"]["end"]+.05,g("sfx/hit.mp3",-25))
add("sfx/hit.mp3",T["15"]["end"]+.15,g("sfx/hit.mp3",-20))
add("sfx/hit.mp3",T["23"]["start"]+.2,g("sfx/hit.mp3",-21))
rs=T["16"]["start"]-0.8; rl=T["18"]["start"]+.5-rs
add("sfx/ring.mp3",rs,g("sfx/ring.mp3",-23),f"atrim=0:{rl:.2f},afade=t=out:st={rl-.4:.2f}:d=0.4,",loop=True)
add("sfx/whoosh.mp3",T["20"]["start"]-.6,g("sfx/whoosh.mp3",-26))
filt.append("".join(labels)+f"amix=inputs={len(labels)}:normalize=0,afade=t=out:st={total-1.3}:d=1.3,alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(["ffmpeg","-y","-v","error"]+inputs+["-filter_complex",";".join(filt),"-map","[out]","-t",str(total),"-ar","48000","seslendirme-mix-v2.wav"],check=True)
print("total",total)
