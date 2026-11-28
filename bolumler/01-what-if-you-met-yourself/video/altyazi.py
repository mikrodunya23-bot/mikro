"""Zaman çizelgesinden ASS (videoya gömülü) ve SRT (YouTube) altyazı üretir. Kullanım: python3 altyazi.py ../ses/zaman-cizelgesi-v2.json"""
import json, sys
d = json.load(open(sys.argv[1]))
def ts(x): return f"{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}"
def srt(x): ms = int(round(x*1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
st = "Inter ExtraBold,{sz},{col},{col},&H00000000,&H96000000,-1,{it},0,0,100,100,0,0,1,4,3,2,90,90,430,1"
hdr = "[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 0\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n"
for n, sz, col, it in (("nar", 66, "&H00FFFFFF", 0), ("main", 66, "&H00FFFFFF", 0), ("twin", 66, "&H00E070FF", 0), ("whisper", 62, "&H00E070FF", -1), ("phone", 66, "&H00FFE040", 0)):
    hdr += f"Style: {n}," + st.format(sz=sz, col=col, it=it) + "\n"
hdr += "\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
ev, sr = [], []
segs = d["segments"]
for i, s in enumerate(segs):
    txt = s["text"] if s["who"] == "nar" else '"' + s["text"] + '"'
    end = min(s["end"] + .25, segs[i+1]["start"] - .02) if i + 1 < len(segs) else s["end"] + .6
    ev.append(f"Dialogue: 0,{ts(s['start'])},{ts(end)},{s['who']},,0,0,0,,{{\\fad(100,100)}}{txt}")
    sr.append(f"{i+1}\n{srt(s['start'])} --> {srt(end)}\n{txt}\n")
open("altyazi-v2.ass", "w").write(hdr + "\n".join(ev) + "\n")
open("altyazi-v2-en.srt", "w").write("\n".join(sr))
