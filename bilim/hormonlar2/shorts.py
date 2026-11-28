#!/usr/bin/env python3
"""Cuts the v2 video into 6 vertical (1080x1920) Shorts with a title, big captions and a 'next part' card.
Needs out_nocap/<scene>.mp4 (render_nocap.sh) and mix.wav. Output: shorts/bolum_<n>.mp4"""
import json, os, re, subprocess
D = os.path.dirname(os.path.abspath(__file__))
TM = json.load(open(f"{D}/timing.json")); S = TM["scenes"]
os.makedirs(f"{D}/shorts", exist_ok=True)
FPS = 30
def gstart(sid, local=0.0): return S[sid]["start"] + local
def line(lid):
    for sid in TM["order"]:
        for l in S[sid]["lines"]:
            if l["id"] == lid: return sid, l
twist = line("h5_06")[1]["t"] - 1.3          # cut inside v9: the door scene starts here
PARTS = [  # (scene pieces [(scene, in, out)], subtitle)
    ([("v0", 0, None), ("v1", 0, None), ("v2", 0, None)], "KAHVE ÇARPIŞMASI"),
    ([("v3", 0, None), ("v4", 0, None)], "47 MESAJ VE BİR KEDİ!"),
    ([("v5", 0, None), ("v6", 0, None), ("v7", 0, None)], "ADRENALİN ROLLER COASTER'I"),
    ([("v8", 0, None)], "SARILMANIN SIRRI"),
    ([("v9", 0, twist)], "KISKANÇLIK VE KIRIK KALP"),
    ([("v9", twist, None), ("v10", 0, None)], "KUZEN SÜRPRİZİ! (FİNAL)"),
]
def ass_time(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"
def chunks(text, n=34):
    parts = re.findall(r'[^.!?…:,]+[.!?…:,]*["”]?\s*', text.replace('\n', ' ')) or [text]
    out, cur = [], ''
    for p in parts:
        if len(cur + p) > n and cur: out.append(cur.strip()); cur = p
        else: cur += p
    if cur.strip(): out.append(cur.strip())
    return out
HEAD = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Series,Inter,58,&H005CE4FF,&H000000FF,&H00200A1E,&H00000000,-1,0,0,0,100,100,2,0,1,6,0,8,40,40,250,1
Style: Part,Inter,50,&H00FFFFFF,&H000000FF,&H00200A1E,&H00000000,-1,0,0,0,100,100,2,0,1,5,0,8,40,40,340,1
Style: Sub,Inter,74,&H00924FFF,&H000000FF,&H00FFFFFF,&H00000000,-1,0,0,0,100,100,1,0,1,6,0,8,40,40,420,1
Style: Cap,Inter,70,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,6,0,8,60,60,1330,1
Style: Next,Inter,58,&H00FFFFFF,&H000000FF,&H00924FFF,&H00924FFF,-1,0,0,0,100,100,1,0,3,16,0,8,80,80,535,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
total = len(PARTS)
ONLY = set(int(x) for x in os.environ.get("ONLY", "").split(",") if x)
for i, (pieces, sub) in enumerate(PARTS, 1):
    if ONLY and i not in ONLY: continue
    # concat list and global time mapping
    lst, segs, acc = [], [], 0.0
    for sid, a, b in pieces:
        b = S[sid]["dur"] if b is None else b
        a = round(round(a * FPS) / FPS, 4); b = round(round(b * FPS) / FPS, 4)
        lst.append(f"file '{D}/{os.environ.get('SRC', 'out_nocap')}/{sid}.mp4'\ninpoint {a}\noutpoint {b}")
        segs.append((sid, a, b, acc)); acc += b - a
    dur = acc
    open(f"{D}/shorts/p{i}.txt", "w").write("\n".join(lst) + "\n")
    ev = [f"Dialogue: 0,{ass_time(0)},{ass_time(dur)},Series,,0,0,0,,AYNI GÜN, ÜÇ KALP KRİZİ!",
          f"Dialogue: 0,{ass_time(0)},{ass_time(dur)},Part,,0,0,0,,BÖLÜM {i}/{total}",
          f"Dialogue: 0,{ass_time(0)},{ass_time(dur)},Sub,,0,0,0,,{sub}"]
    for sid, a, b, off in segs:
        for l in S[sid]["lines"]:
            if l["who"] == "ege" or l["t"] < a - .05 or l["t"] >= b: continue
            cs = chunks(l["text"]); tot = sum(len(c) for c in cs); k = 0
            pre = {"mirac": "{\\c&H005CE4FF&}Miraç: {\\c&H00FFFFFF&}", "yasemin": "{\\c&H00B39DFF&}Yasemin: {\\c&H00FFFFFF&}"}.get(l["who"], "")
            for j, c in enumerate(cs):
                t0 = off + (l["t"] - a) + l["d"] * k / tot; k += len(c); t1 = off + (l["t"] - a) + l["d"] * k / tot + .15
                ev.append(f"Dialogue: 1,{ass_time(t0)},{ass_time(min(t1, dur))},Cap,,0,0,0,,{(pre if j == 0 else '') + c}")
    if i < total: ev.append(f"Dialogue: 2,{ass_time(dur - 2.2)},{ass_time(dur)},Next,,0,0,0,,{{\\fad(200,0)}}DEVAMI BÖLÜM {i + 1}'DE  ▶")
    else: ev.append(f"Dialogue: 2,{ass_time(dur - 3.5)},{ass_time(dur)},Next,,0,0,0,,{{\\fad(200,0)}}ABONE OL, KAÇIRMA!")
    open(f"{D}/shorts/p{i}.ass", "w").write(HEAD + "\n".join(ev) + "\n")
    g0 = gstart(segs[0][0], segs[0][1])
    fc = ("[0:v]setpts=PTS-STARTPTS,fps=30,split[a][b];"
          "[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=26:2,eq=brightness=-0.2:saturation=1.25[bg];"
          "[b]scale=1080:-2[fg];[bg][fg]overlay=0:656,"
          f"ass={D}/shorts/p{i}.ass[v];"
          f"[1:a]afade=t=in:d=0.15,afade=t=out:st={dur - .4:.2f}:d=0.4[au]")
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{D}/shorts/p{i}.txt",
                    "-ss", f"{g0:.3f}", "-t", f"{dur:.3f}", "-i", f"{D}/mix.wav", "-filter_complex", fc, "-map", "[v]", "-map", "[au]",
                    "-t", f"{dur:.3f}", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
                    "-movflags", "+faststart", f"{D}/shorts/bolum_{i}.mp4"], check=True)
    print(f"bolum_{i}.mp4  {dur:.1f}s  {sub}", flush=True)
