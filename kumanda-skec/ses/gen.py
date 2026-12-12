import json, re, urllib.request, difflib, subprocess, sys
H = {"xi-api-key": "dummy", "Content-Type": "application/json"}
MERT, ENES, DENIZ = "01p4omegjS2n3rSDCM5u", "W3uaElFBxHYNIC54Z4ty", "2w5twzryiFg9VNnXphRP"
LINES = [
 ("l1", MERT, "[calm] Kumanda çalışmıyorsa hemen yenisini almayın."),
 ("l2", MERT, "[calm] Önce pilleri çıkarıp tekrar takın."),
 ("l3", MERT, "[calm] Olmadıysa diğer tuşları deneyin."),
 ("l4", MERT, "[suspicious] Sen “misafir yedi” demedin mi?"),
 ("l5", ENES, "[casually] Abi, özel hayat diye bir şey var."),
 ("l6", DENIZ, "[angry] Son baklavayı kim yedi?"),
 ("l7", DENIZ, "[angry] Bu evde baklavanın hesabını soracağım!"),
 ("l8", ENES, "[panicked] Abi görüntüyü nasıl kapatıyoruz?"),
]
def norm(s):
    s = re.sub(r"\[[^\]]*\]", " ", s).lower().replace("i̇", "i")
    return re.findall(r"[a-zçğıöşü0-9]+", s)
def stt(path):
    out = subprocess.check_output(["curl", "-s", "-H", "xi-api-key: dummy", "-F", "model_id=scribe_v1", "-F", "language_code=tur", "-F", f"file=@{path}", "https://api.elevenlabs.io/v1/speech-to-text"])
    return json.loads(out).get("text", "")
only = sys.argv[1:]
for name, voice, text in LINES:
    if only and name not in only: continue
    best = None
    for a in range(3):
        body = {"text": text, "model_id": "eleven_v3", "voice_settings": {"stability": 0.5}}
        req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128", data=json.dumps(body).encode(), headers=H)
        f = f"{name}_try{a}.mp3"; open(f, "wb").write(urllib.request.urlopen(req, timeout=300).read())
        got = stt(f); r = difflib.SequenceMatcher(None, norm(text), norm(got)).ratio()
        print(name, a, round(r, 2), got, flush=True)
        if best is None or r > best[0]: best = (r, f)
        if r >= 0.95: break
    subprocess.run(["cp", best[1], f"{name}.mp3"], check=True)
    # sessizlik kırp, süre yaz
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{name}.mp3", "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse", f"{name}_t.wav"], check=True)
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{name}_t.wav"]))
    print("SEÇİLDİ", name, round(best[0], 2), "süre", round(d, 2), flush=True)
