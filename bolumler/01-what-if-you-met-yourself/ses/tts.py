import json,subprocess,sys
V="nPczCjzI2devNBz1zQrb"  # Brian, American
S={"nar":dict(stability=0.55,similarity_boost=0.8,style=0.35),
   "main":dict(stability=0.45,similarity_boost=0.8,style=0.45),
   "twin":dict(stability=0.3,similarity_boost=0.8,style=0.65),
   "whisper":dict(stability=0.35,similarity_boost=0.8,style=0.6),
   "phone":dict(stability=0.4,similarity_boost=0.8,style=0.5)}
segs=json.load(open('segments.json'))
only=sys.argv[1:]
for s in segs:
    if only and s['id'] not in only: continue
    text=s['text']
    body=dict(text=text,model_id="eleven_multilingual_v2",voice_settings=dict(S[s['who']],use_speaker_boost=True))
    out=f"parcalar/{s['id']}_{s['who']}.mp3"
    r=subprocess.run(["curl","-s","-o",out,"-w","%{http_code}","-X","POST",
      f"https://api.elevenlabs.io/v1/text-to-speech/{V}?output_format=mp3_44100_128",
      "-H","xi-api-key: dummy","-H","Content-Type: application/json","-d",json.dumps(body)],capture_output=True,text=True)
    print(s['id'],r.stdout)
