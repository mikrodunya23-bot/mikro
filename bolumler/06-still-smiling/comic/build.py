#!/usr/bin/env python3
"""Part 6: çizgi roman bölümünü ses zaman çizelgesinden kurar: index.html (paneller + metin + GSAP zaman çizelgesi).
Ses dosyasına dokunulmaz; zamanlar ../ses/zaman-cizelgesi-v2.json'dan okunur.  Kullanım: python3 build.py"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(HERE, "..", "ses", "zaman-cizelgesi.json")))
TOTAL = TL["total"]
SEG = {s["id"]: s for s in TL["segments"]}
def S(i): return SEG[i]["start"]
def E(i): return SEG[i]["end"]

# (art, başlangıç, kamera)  — kamera: (scale0, scale1, x0, x1, y0, y1)
PUSH = (1.0, 1.08, 0, 0, 0, 0)
SHOTS = [
    ("twoEach", 0.0, (1.0, 1.1, 0, 0, 0, 0)),
    ("hundred", S("02") - .1, (1.0, 1.08, 0, 0, 0, 0)),
    ("thousand", S("03") - .05, (1.0, 1.08, 0, 0, 0, 0)),
    ("screaming", S("04") - .1, (1.1, 1.0, 0, 0, 0, 0)),
    ("twinRealize", S("05") - .1, PUSH),
    ("twinNo", S("06") - .1, (1.0, 1.14, 0, 0, 0, 0)),
    ("cracking", S("07") - .1, (1.0, 1.1, 0, 0, 0, 0)),
    ("tomorrowHope", S("08") - .1, PUSH),
    ("grabArm", S("10") - .1, (1.0, 1.1, 0, 0, 0, 0)),
    ("pullIn", S("11") - .1, (1.0, 1.12, 0, 40, 0, 0)),
    ("crash", S("12") - .05, (1.1, 1.0, 0, 0, 0, 0)),
    ("darkness", E("12") + .35, (1.0, 1.0, 0, 0, 0, 0)),
    ("wakeBed", S("14") - .4, (1.0, 1.08, 0, 0, 20, -20)),
    ("momSmile", S("16") - .1, PUSH),
    ("family", S("19") - .1, (1.0, 1.08, 0, 0, 0, 0)),
    ("meRelief", S("21") - .1, (1.0, 1.06, 0, 0, 0, 0)),
    ("bathroomIn", S("22") - .1, (1.0, 1.04, 0, 0, 0, 0)),
    ("raiseHand", S("23") + .6, (1.04, 1.08, 0, 0, 0, 0)),
    ("smileBoth", S("26") - .1, (1.08, 1.12, 0, 0, 0, 0)),
    ("reflNoSmile", S("27") - .1, (1.12, 1.25, -80, -160, 0, 0)),
    ("reflLifts", S("28") - .1, (1.1, 1.2, -60, -140, 0, 0)),
    ("knock", S("29") - .1, (1.0, 1.1, 0, 0, 0, 0)),
    ("reflSpeak", S("31") - .15, (1.0, 1.12, 0, 0, 0, 0)),
    ("reflGrin", E("31") + .1, (1.12, 1.2, 0, 0, 0, 0)),
    ("theEnd", E("31") + .9, (1.06, 1.0, 0, 0, 0, 0)),
]
FX = [(S("06"), "flash"), (S("06"), "shake"), (S("07"), "shake"), (S("12") - .05, "flash"), (S("12") - .05, "shake"), (E("27") + .05, "flash"), (S("29"), "shake"), (E("31") + .1, "flash")]
NARR = [f"{i:02d}" for i in range(1, 31) if i not in (6, 18)]
POS = {k: (128, 230) for k in NARR}
BAL = {"06": (140, 300, 520, "twin"), "18": (140, 300, 520, "mom"), "31": (120, 300, 560, "reflw")}

def esc(s): return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

panels, texts, js = [], [], []
for k, (art, a, cam) in enumerate(SHOTS):
    b = SHOTS[k + 1][1] if k + 1 < len(SHOTS) else TOTAL
    pid = f"p{k}"
    panels.append(f'<div id="{pid}" class="panel" style="visibility:hidden"><div id="{pid}-cam" class="cam"><svg data-art="{art}"></svg></div></div>')
    js.append(f'tl.set("#{pid}", {{visibility: "visible"}}, {a:.3f}); tl.set("#{pid}", {{visibility: "hidden"}}, {b:.3f});')
    s0, s1, x0, x1, y0, y1 = cam
    js.append(f'tl.fromTo("#{pid}-cam", {{scale: {s0}, x: {x0}, y: {y0}}}, {{scale: {s1}, x: {x1}, y: {y1}, duration: {b - a:.3f}, ease: "sine.inOut"}}, {a:.3f});')

for s in TL["segments"]:
    i, who = s["id"], s["who"]
    txt = esc(s["text"].upper())
    st, en = s["start"], s["end"]
    nxt = [x["start"] for x in TL["segments"] if x["start"] > st]
    off = min(en + .35, (nxt[0] - .05) if nxt else TOTAL)
    tid = f"t{i}"
    n = len(txt)
    if i in BAL:
        left, top, tx, kind = BAL[i]
        fs = 64 if n < 26 else 56 if n < 44 else 50
        cls = {"twin": "bl-in tw", "me": "bl-in", "phone": "zap-in", "mom": "bl-in", "her": "bl-in", "herx": "th-in tw", "tom": "zap-in", "twinw": "th-in tw", "reflw": "th-in tw"}[kind]
        est = min(800, n * fs * 0.40 + 90)          # balon genişliği tahmini: kuyruk balonun içinde kalsın
        tx = int(max(70, min(tx, est - 80)))

        texts.append(f'<div class="txt" style="left:{left}px;top:{top}px"><div id="{tid}" class="{cls}" style="--tx:{tx}px;font-size:{fs}px;opacity:0">{txt}</div></div>')
        js.append(f'tl.fromTo("#{tid}", {{scale: 0, opacity: 1}}, {{scale: 1, duration: 0.24, ease: "back.out(2)"}}, {st:.3f}); tl.to("#{tid}", {{opacity: 0, duration: 0.12}}, {off:.3f});')
        if kind in ("twin", "me", "mom", "phone", "her", "herx", "tom", "twinw", "reflw"):
            kind = {"herx": "her", "twinw": "twin", "reflw": "refl"}.get(kind, kind)
            flaps = max(1, int((en - st) / .13) | 1)
            js.append(f'tl.to(\'.lip[data-who="{kind}"]\', {{opacity: 1, duration: 0.13, ease: "steps(1)", repeat: {flaps}, yoyo: true}}, {st:.3f}); tl.set(\'.lip[data-who="{kind}"]\', {{opacity: 0}}, {en:.3f});')
    else:
        left, top = POS[i]
        fs = 60 if n < 30 else 54 if n < 46 else 48
        texts.append(f'<div class="txt" style="left:{left}px;top:{top}px"><div id="{tid}" class="nar-in" style="font-size:{fs}px;opacity:0">{txt}</div></div>')
        js.append(f'tl.fromTo("#{tid}", {{scaleX: 0, opacity: 1}}, {{scaleX: 1, duration: 0.2, ease: "power3.out"}}, {st:.3f}); tl.to("#{tid}", {{opacity: 0, duration: 0.12}}, {off:.3f});')

for t, kind in FX:
    if kind == "flash": js.append(f'tl.set("#flash", {{opacity: 0.85}}, {t:.3f}); tl.to("#flash", {{opacity: 0, duration: 0.3, ease: "power2.out"}}, {t + .01:.3f});')
    if kind == "shake": js.append(f'tl.set("#stage", {{x: -18}}, {t:.3f}); tl.to("#stage", {{x: 0, duration: 0.45, ease: "elastic.out(1.2,0.25)"}}, {t + .01:.3f});')
    if kind == "black" and False: js.append(f'tl.fromTo("#black", {{opacity: 0}}, {{opacity: 1, duration: 0.2}}, {t:.3f}); tl.set("#black", {{opacity: 0}}, {max(t + .22, SHOTS[[s[0] for s in SHOTS].index("phone")][1]):.3f});')
js.append(f'tl.fromTo("#black2", {{opacity: 0}}, {{opacity: 1, duration: 1.1}}, {TOTAL - 1.3:.3f});')
js.append(f'tl.set({{}}, {{}}, {TOTAL:.3f});')

CSS = """
@font-face { font-family: "Bangers"; src: url("../../01-what-if-you-met-yourself/comic/assets/fonts/bangers-latin.woff2") format("woff2"); }
@font-face { font-family: "Bangers"; src: url("../../01-what-if-you-met-yourself/comic/assets/fonts/bangers-latin-ext.woff2") format("woff2"); unicode-range: U+0100-024F; }
html, body { margin: 0; background: #000; }
#stage { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #0d1430; font-family: "Bangers", sans-serif; }
.panel { position: absolute; inset: 0; overflow: hidden; }
.cam { position: absolute; inset: 0; transform-origin: 50% 55%; }
.cam svg { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
.txt { position: absolute; width: 800px; z-index: 10; }
.nar-in { position: relative; display: inline-block; background: #ffd84a; color: #16121c; border: 6px solid #16121c; box-shadow: 10px 10px 0 #16121c;
          padding: 18px 30px 14px; line-height: 1.06; letter-spacing: 2px; transform-origin: 0% 0%; }
.bl-in, .th-in, .zap-in { position: relative; display: inline-block; background: #ffffff; color: #16121c; border: 7px solid #16121c; border-radius: 60px;
          padding: 30px 40px 22px; line-height: 1.06; letter-spacing: 2px; text-align: center; transform-origin: var(--tx) 120%; }
.bl-in::before { content: ""; position: absolute; left: calc(var(--tx) - 30px); bottom: -62px; border-left: 30px solid transparent; border-right: 30px solid transparent; border-top: 62px solid #16121c; }
.bl-in::after { content: ""; position: absolute; left: calc(var(--tx) - 20px); bottom: -46px; border-left: 20px solid transparent; border-right: 20px solid transparent; border-top: 48px solid #ffffff; }
.tw { background: #f3e9ff; border-color: #16121c; color: #3a0d5c; }
.bl-in.tw::after { border-top-color: #f3e9ff; }
.th-in { border-style: dashed; border-radius: 90px; font-style: italic; }
.th-in::before { content: ""; position: absolute; left: calc(var(--tx) - 22px); bottom: -52px; width: 44px; height: 34px; border-radius: 50%; background: #f3e9ff; border: 6px solid #16121c; }
.th-in::after { content: ""; position: absolute; left: calc(var(--tx) - 4px); bottom: -88px; width: 24px; height: 20px; border-radius: 50%; background: #f3e9ff; border: 5px solid #16121c; }
.zap-in { background: #dff4ff; border-radius: 10px; box-shadow: 10px 10px 0 #16121c; color: #0b3a66; transform: rotate(-2deg); clip-path: polygon(0 6%, 6% 0, 50% 4%, 94% 0, 100% 8%, 97% 50%, 100% 92%, 92% 100%, 50% 96%, 8% 100%, 0 94%, 3% 50%); }
#flash, #black, #black2 { position: absolute; inset: 0; z-index: 20; opacity: 0; pointer-events: none; }
#flash { background: #fff; } #siren { position:absolute; inset:0; z-index:9; opacity:0; mix-blend-mode:screen; background:#e83b2e; } #black, #black2 { background: #000; }
"""

html = f"""<!doctype html>
<html><head><meta charset="utf-8"><title>What If You Met Yourself — Part 6</title><style>{CSS}</style></head>
<body><div id="stage">
{chr(10).join(panels)}
{chr(10).join(texts)}
<div id="siren"></div><div id="flash"></div><div id="black"></div><div id="black2"></div>
</div>
<script src="../../01-what-if-you-met-yourself/comic/assets/gsap.min.js"></script>
<script src="../../01-what-if-you-met-yourself/comic/assets/comic.js"></script>
<script src="comic_ep6.js"></script>
<script>
Comic.drawAll(document);
const tl = gsap.timeline({{paused: true}});
{chr(10).join(js)}
window.__tl = tl; window.TOTAL = {TOTAL};
window.seek = (t) => {{ tl.seek(t, false); }};
document.fonts.ready.then(() => {{ window.__ready = true; }});
</script></body></html>
"""
open(os.path.join(HERE, "index.html"), "w").write(html)
print("index.html", len(SHOTS), "panel,", len(TL["segments"]), "satır, toplam", TOTAL, "sn")
