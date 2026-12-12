import json,urllib.request
H={"xi-api-key":"dummy","Content-Type":"application/json"}
S=[("rewind","VHS videotape rewinding fast, high pitched mechanical whirring with tape squeal",2.6),
("click","single small plastic TV remote control button click, close up, dry",0.5),
("play","old VCR play button mechanical clunk then tape starts",1.0),
("slurp","person loudly slurping hot tea from a small glass, short sip",1.0),
("chomp","one big comedic bite into a crunchy pastry, mouth full chomp",0.8),
("gulp","cartoon loud gulp swallow",0.6),
("whoosh","fast whoosh of a slipper swinging through the air",0.6),
("slap","loud flat slap of a rubber slipper hitting a wooden floor, sharp impact",0.8),
("room","quiet living room ambience, soft wall clock ticking, very calm",15)]
for n,p,d in S:
    req=urllib.request.Request("https://api.elevenlabs.io/v1/sound-generation",data=json.dumps({"text":p,"duration_seconds":d,"prompt_influence":0.6}).encode(),headers=H)
    open(f"sfx_{n}.mp3","wb").write(urllib.request.urlopen(req,timeout=300).read());print(n)
