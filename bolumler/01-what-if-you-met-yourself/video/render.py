"""Bölüm 1 stilize animatik: kareleri üretip ffmpeg'e aktarır.
Kullanım: python3 render.py  (ses/zaman-cizelgesi.json ve ses/seslendirme-mix.wav gerekir)
"""
import json, math, os, random, subprocess, sys
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

HERE = os.path.dirname(os.path.abspath(__file__))
SES = os.path.join(HERE, "..", "ses")
W, H, FPS = 1080, 1920, 30
TL = json.load(open(os.path.join(SES, "zaman-cizelgesi.json")))
TOTAL = TL["total"]
SEG = {s["id"]: s for s in TL["segments"]}

CYAN = (40, 220, 255); MAG = (255, 40, 200); ORANGE = (255, 150, 60)

# ---------- yardımcılar ----------
def ease(x): x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def lerp(a, b, t): return a + (b - a) * t

def glow(img, mask_draw_fn, color, radius, strength=1.0):
    m = Image.new("L", img.size, 0); mask_draw_fn(ImageDraw.Draw(m))
    g = m.filter(ImageFilter.GaussianBlur(radius))
    if strength != 1.0: g = g.point(lambda v: min(255, int(v * strength)))
    col = Image.new("RGB", img.size, color)
    return Image.composite(col, img, g) if False else ImageChops.add(img, ImageChops.multiply(col, Image.merge("RGB", (g, g, g))))

def vgrad(size, top, bottom):
    w, h = size; g = Image.new("RGB", (1, h))
    for y in range(h):
        t = y / (h - 1); g.putpixel((0, y), tuple(int(lerp(top[i], bottom[i], t)) for i in range(3)))
    return g.resize(size)

# ---------- arka planlar (bir kez üretilir) ----------
def street_bg(accent=CYAN, warm=ORANGE, horizon=0.47, seed=1):
    random.seed(seed)
    img = vgrad((W, H), (4, 6, 16), (6, 12, 26))
    d = ImageDraw.Draw(img)
    vx, vy = W // 2, int(H * horizon)
    # binalar (perspektif)
    for side in (-1, 1):
        for k in range(7):
            x0 = vx + side * (90 + k * 70); x1 = vx + side * (140 + k * 120)
            if side < 0: x0, x1 = x1, x0
            top = vy - 260 - k * 120 - random.randint(0, 120)
            col = (10 + k, 12 + k, 22 + 2 * k)
            d.polygon([(x0, vy + 40), (x1, vy + 40 + k * 60), (x1, top - k * 80), (x0, top)], fill=col)
            for _ in range(10 + k * 3):  # pencereler
                wx = random.randint(min(x0, x1) + 6, max(x0, x1) - 14); wy = random.randint(top - k * 60 + 20, vy)
                if random.random() < 0.45:
                    c = warm if side < 0 else accent
                    d.rectangle([wx, wy, wx + 8 + k, wy + 12 + k], fill=tuple(int(v * random.uniform(.25, .6)) for v in c))
    # yol
    d.polygon([(vx - 60, vy + 40), (vx + 60, vy + 40), (W + 300, H), (-300, H)], fill=(8, 12, 22))
    # sokak lambaları + parıltı + ıslak yansıma
    lamps = [(vx - 260, vy - 330, warm, 46), (vx + 300, vy - 300, accent, 46), (vx - 120, vy - 150, warm, 26), (vx + 130, vy - 140, accent, 26), (vx - 50, vy - 60, accent, 14), (vx + 50, vy - 55, warm, 14)]
    for lx, ly, c, r in lamps:
        img = glow(img, lambda dd, lx=lx, ly=ly, r=r: dd.ellipse([lx - r, ly - r, lx + r, ly + r], fill=255), c, r * 2.2, 1.6)
        rx = vx + (lx - vx) * 1.6
        img = glow(img, lambda dd, rx=rx, r=r, ly=ly: dd.rectangle([rx - r * .5, vy + 60 + (vy - ly) * .2, rx + r * .5, H], fill=110), c, r * 1.2, 1.0)
    # sis
    img = glow(img, lambda dd: dd.ellipse([-200, vy - 160, W + 200, vy + 200], fill=70), (60, 90, 120), 120, 1.0)
    return img

def room_bg(kind):
    img = vgrad((W, H), (34, 38, 44), (18, 20, 24))
    d = ImageDraw.Draw(img)
    if kind == "bed":
        d.rectangle([140, 300, 520, 900], fill=(70, 78, 88))  # pencere
        img = glow(img, lambda dd: dd.rectangle([160, 320, 500, 880], fill=200), (150, 165, 180), 60, 1.2)
        d = ImageDraw.Draw(img)
        d.line([330, 320, 330, 880], fill=(40, 44, 50), width=10); d.line([160, 600, 500, 600], fill=(40, 44, 50), width=10)
        d.rectangle([0, 1150, W, H], fill=(24, 26, 30))
        d.rounded_rectangle([120, 1180, 1000, 1420], 30, fill=(58, 62, 70))      # yatak
        d.rounded_rectangle([120, 1100, 360, 1200], 30, fill=(80, 84, 92))       # yastık
    else:
        d.rectangle([0, 1180, W, H], fill=(26, 28, 32))
        d.rectangle([380, 250, 700, 520], fill=(60, 64, 70))
        img = glow(img, lambda dd: dd.ellipse([440, 180, 640, 330], fill=200), (200, 200, 190), 70, 1.0)
        d = ImageDraw.Draw(img)
        d.rectangle([150, 1080, 930, 1120], fill=(55, 50, 46)); d.rectangle([190, 1120, 220, 1400], fill=(45, 40, 38)); d.rectangle([860, 1120, 890, 1400], fill=(45, 40, 38))
    return img

# ---------- siluet ----------
def figure(d, cx, gy, h, facing="back", arm_l=0.0, arm_r=0.0, step=0.0, fill=(2, 3, 6)):
    """facing: back | left | right. arm: 0 aşağı, 1 omuz hizasında öne/yukarı."""
    u = h / 100.0
    hy = gy - 92 * u
    d.ellipse([cx - 7 * u, hy - 8 * u, cx + 7 * u, hy + 8 * u], fill=fill)            # kafa
    d.polygon([(cx - 8 * u, hy - 4 * u), (cx + 8 * u, hy - 4 * u), (cx + 10 * u, hy + 8 * u), (cx - 10 * u, hy + 8 * u)], fill=fill)  # kapüşon
    sh = gy - 80 * u
    d.polygon([(cx - 15 * u, sh), (cx + 15 * u, sh), (cx + 13 * u, gy - 42 * u), (cx - 13 * u, gy - 42 * u)], fill=fill)  # gövde
    d.ellipse([cx - 15 * u, sh - 4 * u, cx + 15 * u, sh + 8 * u], fill=fill)
    s = math.sin(step) * 6 * u
    for sx, off in ((-1, s), (1, -s)):  # bacaklar
        d.polygon([(cx + sx * 2 * u, gy - 44 * u), (cx + sx * 12 * u, gy - 44 * u), (cx + sx * 9 * u + off, gy), (cx + sx * 3 * u + off, gy)], fill=fill)
    def arm(side, a):
        x0 = cx + side * 13 * u; y0 = sh + 4 * u
        if facing == "back":
            ang = math.radians(lerp(92, 20, a)); dx = side * math.cos(ang) * 0 + side * lerp(3, 22, a) * u; dy = math.sin(ang) * 36 * u
            x1, y1 = x0 + dx, y0 + lerp(36, -30, a) * u
        else:
            dirx = 1 if facing == "right" else -1
            x0 = cx + dirx * 4 * u
            ex, ey = x0 + dirx * lerp(2, 16, a) * u, y0 + lerp(30, 6, a) * u      # dirsek
            x1, y1 = ex + dirx * lerp(1, 6, a) * u, ey + lerp(30, -30, a) * u      # el
            d.line([x0, y0, ex, ey], fill=fill, width=int(9 * u))
            x0, y0 = ex, ey
        d.line([x0, y0, x1, y1], fill=fill, width=int(9 * u))
        d.ellipse([x1 - 5 * u, y1 - 5 * u, x1 + 5 * u, y1 + 5 * u], fill=fill)
        if a > 0.6 and facing != "back":  # açık avuç, parmaklar yukarı
            for f in range(4):
                d.line([x1, y1, x1 + (f - 1.5) * 2.2 * u, y1 - 10 * u], fill=fill, width=max(2, int(2.6 * u)))
            d.line([x1, y1, x1 + (1 if facing == "right" else -1) * 6 * u, y1 - 3 * u], fill=fill, width=max(2, int(2.6 * u)))
    arm(-1, arm_l); arm(1, arm_r)

def rim_figure(img, color, strength=1.4, radius=14, **kw):
    img = glow(img, lambda dd: figure(dd, fill=255, **kw), color, radius, strength)
    figure(ImageDraw.Draw(img), **kw)
    return img

def head(img, cx, cy, r, color, profile=0, smile=0.0, rim=1.6):
    """profile: -1 sola, 1 sağa bakar, 0 karşıya. smile: 0..1 parlayan gülümseme."""
    def draw(dd, fill):
        dd.ellipse([cx - r * .9, cy - r * 1.1, cx + r * .9, cy + r * .75], fill=fill)            # kapüşon (başın arkası)
        dd.ellipse([cx - r * .74, cy - r * .95, cx + r * .74, cy + r * 1.0], fill=fill)          # baş
        if profile: dd.polygon([(cx + profile * r * .66, cy - r * .1), (cx + profile * r * .92, cy + r * .22), (cx + profile * r * .66, cy + r * .38)], fill=fill)
        dd.rectangle([cx - r * .38, cy + r * .6, cx + r * .38, cy + r * 1.5], fill=fill)           # boyun
        dd.ellipse([cx - r * 2.1, cy + r * 1.3, cx + r * 2.1, cy + r * 2.9], fill=fill)             # omuzlar
        dd.rectangle([cx - r * 2.1, cy + r * 2.1, cx + r * 2.1, cy + r * 6], fill=fill)
    img = glow(img, lambda dd: draw(dd, 255), color, r * .18, rim)
    draw(ImageDraw.Draw(img), (2, 3, 6))
    if smile > 0:
        sx = cx + profile * r * .35; sw = r * (.55 if not profile else .35) * (0.4 + .6 * smile); sy = cy + r * .42
        def sm(dd):
            dd.arc([sx - sw, sy - sw * .6, sx + sw, sy + sw * .5], 15, 165, fill=255, width=max(3, int(r * .05)))
        img = glow(img, sm, (255, 255, 255), r * .06, 2.5 * smile)
        img = glow(img, sm, color, r * .2, 1.2 * smile)
    return img

# ---------- yağmur ----------
RAIN = [(random.Random(i).uniform(-200, W + 200), random.Random(i * 7).uniform(0, H), random.Random(i * 3).uniform(1400, 2600), random.Random(i * 5).uniform(30, 90), random.Random(i * 11).uniform(.25, .8)) for i in range(420)]
def rain(img, t, color=(170, 210, 255), amt=1.0):
    lay = Image.new("L", img.size, 0); d = ImageDraw.Draw(lay)
    for i, (x, y, v, ln, a) in enumerate(RAIN[: int(len(RAIN) * amt)]):
        yy = (y + v * t) % (H + 200) - 100; xx = x - (yy * .08)
        d.line([xx, yy, xx - ln * .08, yy + ln], fill=int(255 * a * .55), width=2)
    col = Image.new("RGB", img.size, color)
    return Image.composite(col, img, lay)

def zoom(img, z, cx=.5, cy=.5):
    if z <= 1.0001: return img
    w, h = W / z, H / z; x0 = (W - w) * cx; y0 = (H - h) * cy
    return img.crop((int(x0), int(y0), int(x0 + w), int(y0 + h))).resize((W, H), Image.BILINEAR)

def vignette():
    m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).ellipse([-250, -150, W + 250, H + 150], fill=255)
    return m.filter(ImageFilter.GaussianBlur(220))
VIG = None

# ---------- sahneler ----------
def S(id_, k="start"): return SEG[id_][k]
SHOTS = [  # (bitiş, isim)
    (S("02") - .3, "s1"), (S("03") - .2, "s2a"), (S("05") - .4, "s2b"), (S("07") - .2, "s3a"),
    (S("09") - .5, "s3b"), (S("12") - .2, "s4a"), (S("13") - .3, "s4b"), (S("14") + 1.4, "s5a"),
    (S("15") - .3, "s5b"), (S("15", "end") + 1.1, "s5c"), (S("18") - .1, "s6a"), (S("20") - .4, "s6b"),
    (S("22") - .4, "s7a"), (TOTAL, "s7b")]

BG = {}
def init():
    global VIG
    BG["street"] = street_bg(); BG["street_m"] = street_bg(MAG, (120, 60, 255), seed=4)
    BG["bed"] = room_bg("bed"); BG["kitchen"] = room_bg("kitchen"); VIG = vignette()

def shot_at(t):
    st = 0
    for end, name in SHOTS:
        if t < end: return name, st, end
        st = end
    return SHOTS[-1][1], st, TOTAL

def frame(n):
    t = n / FPS; name, st, en = shot_at(t); lt = t - st; p = (t - st) / max(.01, en - st)
    if name == "s1":
        img = BG["street"].copy()
        img = rim_figure(img, CYAN, cx=W / 2 + math.sin(lt * 4) * 4, gy=1500 - p * 120, h=520 - p * 120, facing="back", step=lt * 8)
        img = zoom(img, 1 + .12 * p, .5, .6); img = rain(img, t)
    elif name == "s2a":
        img = BG["street"].copy(); d = ImageDraw.Draw(img)
        a = ease((lt - .4) / 1.6)
        if a > 0:
            tw = rim_figure(Image.new("RGB", (W, H), 0), MAG, 1.8, cx=W / 2 + 20, gy=980, h=230, facing="back")
            m = Image.new("L", (W, H), 0); figure(ImageDraw.Draw(m), cx=W / 2 + 20, gy=980, h=230, facing="back", fill=255)
            m = ImageChops.lighter(m, tw.convert("L")).point(lambda v: int(v * a))
            img = Image.composite(tw, img, m)
        img = rim_figure(img, CYAN, cx=W / 2 - 160, gy=2050, h=1050, facing="back", step=lt * 6 * (1 - p))
        img = zoom(img, 1 + .1 * p, .5, .5); img = rain(img, t)
    elif name in ("s2b", "s3a"):
        img = BG["street"].copy()
        walking = name == "s2b" and t < S("04") + .55
        stp = lt * 6 if walking else 0
        gap = 230 if name == "s3a" else lerp(330, 230, ease((t - st) / max(.1, S("04") + .55 - st)))
        al = ar = 0.0
        if name == "s3a":
            al = ease((t - S("05")) / 1.3); ar = ease((t - S("06")) / 1.1)
        img = rim_figure(img, CYAN, 1.6, 16, cx=W / 2 - gap, gy=1560, h=700, facing="right", arm_r=al, step=stp)
        img = rim_figure(img, MAG, 1.6, 16, cx=W / 2 + gap, gy=1560, h=700, facing="left", arm_r=ar, step=stp)
        z = 1 + .06 * p if name == "s2b" else 1.06 + .14 * ease(p)
        img = zoom(img, z, .5, .62); img = rain(img, t)
        if name == "s3a" and S("06", "end") < t < S("06", "end") + .25:  # vurgu flaşı
            img = Image.blend(img, Image.new("RGB", (W, H), (255, 255, 255)), .25 * (1 - (t - S("06", "end")) / .25))
    elif name == "s3b":
        img = vgrad((W, H), (40, 0, 40), (10, 0, 20)); img = glow(img, lambda dd: dd.ellipse([100, 300, 1000, 1300], fill=140), MAG, 200, 1.4)
        sm = ease((t - S("07")) / 1.2) * (1 if t > S("07") + .6 else .4)
        img = head(img, W / 2, 860, 300, MAG, 0, smile=sm, rim=2.2)
        img = zoom(img, 1 + .1 * p, .5, .45); img = rain(img, t, (255, 170, 230), .6)
    elif name == "s4a":
        img = BG["street"].copy(); img = Image.blend(img, Image.new("RGB", (W, H), 0), .35)
        close = ease((t - S("10")) / 2.5)
        img = head(img, W / 2 - 230 + close * 40, 900, 210, CYAN, 1)
        img = head(img, W / 2 + 260 - close * 80, 880 - close * 10, 215 + close * 25, MAG, -1)
        img = zoom(img, 1 + .08 * p, .5, .5); img = rain(img, t)
    elif name == "s4b":
        img = BG["street"].copy(); img = Image.blend(img, Image.new("RGB", (W, H), 0), .4)
        shake = math.sin(lt * 40) * 6 * (1 - p)
        img = head(img, W / 2 + shake, 860 - abs(shake), 300, CYAN, 0)
        img = rain(img, t)
    elif name == "s5a":
        img = vgrad((W, H), (6, 4, 14), (2, 2, 6))
        z = 1 + .35 * ease(p)
        img = head(img, W / 2 - 180, 900, 380, CYAN, 1)
        img = head(img, W / 2 + 330 - p * 60, 820, 400, MAG, -1)
        img = zoom(img, z, .42, .45); img = rain(img, t, (150, 150, 200), .4)
    elif name == "s5b":
        img = BG["bed"].copy(); d = ImageDraw.Draw(img)
        up = ease(p * 1.4)
        cx, cy = 300, 1170 - up * 160
        d.ellipse([cx - 45, cy - 55, cx + 45, cy + 50], fill=(10, 11, 13))
        d.polygon([(cx - 70, cy + 40), (cx + 70, cy + 40), (cx + 90 + up * 20, 1260), (cx - 60, 1260)], fill=(10, 11, 13))
        d.rounded_rectangle([cx + 40, 1220, 1000, 1330], 30, fill=(78, 84, 94))  # yorgan
        img = zoom(img, 1 + .06 * p, .4, .6)
        if lt < .2: img = Image.blend(Image.new("RGB", (W, H), (255, 255, 255)), img, lt / .2)
    elif name == "s5c":
        img = BG["kitchen"].copy(); d = ImageDraw.Draw(img)
        back = ease((t - (st + .8)) / 1.5)
        for i, (x, s) in enumerate([(300, 1.0), (540, 1.05), (780, .95)]):
            dx = (80 * back if i == 2 else 0); gy = 1400 if i != 2 else 1400 - back * 10
            figure(d, x + dx, gy - (0 if i != 2 or back > 0 else 0), 520 * s, facing="back", fill=(14, 15, 18))
            hx = x + dx; hy = gy - 92 * 5.2 * s
            # sabit bakış: soluk göz noktaları
            d.ellipse([hx - 14, hy - 4, hx - 6, hy + 4], fill=(200, 205, 210)); d.ellipse([hx + 6, hy - 4, hx + 14, hy + 4], fill=(200, 205, 210))
        img = zoom(img, 1 + .12 * ease(p), .5, .45)
        img = Image.blend(img, Image.new("RGB", (W, H), 0), .15)
        ht = S("15", "end") + .2
        if t > ht: img = Image.blend(img, Image.new("RGB", (W, H), 0), ease((t - ht) / .5))
    elif name == "s6a":
        img = vgrad((W, H), (6, 8, 18), (2, 2, 8))
        for i, (x, y, c) in enumerate([(200, 400, (255, 40, 60)), (850, 330, (40, 120, 255)), (600, 1500, (255, 40, 60)), (150, 1300, (40, 120, 255)), (950, 1100, ORANGE)]):
            img = glow(img, lambda dd, x=x, y=y: dd.ellipse([x - 80, y - 80, x + 80, y + 80], fill=170), c, 110, 1.2)
        ring = t < S("18") + .3
        vib = math.sin(lt * 70) * 7 if ring and (lt % 1.0) < .6 else 0
        px, py, pw, ph = W / 2 - 230 + vib, 520, 460, 920
        d = ImageDraw.Draw(img)
        d.rounded_rectangle([px - 14, py - 14, px + pw + 14, py + ph + 14], 70, fill=(20, 22, 28))
        screen = vgrad((pw, ph), (30, 40, 60), (10, 12, 22)); img.paste(screen, (int(px), int(py)), Image.new("L", (pw, ph), 255))
        d = ImageDraw.Draw(img)
        f1 = ImageFont.truetype(FONT_R, 34); f2 = ImageFont.truetype(FONT_B, 88); f3 = ImageFont.truetype(FONT_R, 40)
        d.text((px + pw / 2, py + 170), "incoming call", font=f1, fill=(170, 180, 200), anchor="mm")
        d.text((px + pw / 2, py + 290), "Me", font=f2, fill=(255, 255, 255), anchor="mm")
        d.text((px + pw / 2, py + 380), "+1 (555) 014-2271", font=f3, fill=(200, 210, 230), anchor="mm")
        pulse = (math.sin(lt * 8) + 1) / 2 if ring else 0
        for bx, c in ((px + 110, (230, 50, 60)), (px + pw - 110, (40, 200, 90))):
            img = glow(img, lambda dd, bx=bx: dd.ellipse([bx - 55, py + ph - 200, bx + 55, py + ph - 90], fill=255), c, 20 + 20 * pulse, .8)
            ImageDraw.Draw(img).ellipse([bx - 50, py + ph - 195, bx + 50, py + ph - 95], fill=c)
        if t > S("18") + .3:  # cevaplandı
            d = ImageDraw.Draw(img); d.rectangle([px, py + 120, px + pw, py + 220], fill=(18, 22, 36))
            d.text((px + pw / 2, py + 170), "00:0%d" % int(t - S("18") - .3), font=f1, fill=(120, 230, 150), anchor="mm")
        # el
        d = ImageDraw.Draw(img)
        d.rounded_rectangle([px + 40, py + ph - 10, px + pw - 20, py + ph + 260], 120, fill=(4, 5, 8))   # avuç
        d.rectangle([px + 120, py + ph + 150, px + pw - 60, H], fill=(4, 5, 8))                              # bilek
        for k in range(3): d.rounded_rectangle([px + pw - 6, py + 430 + k * 110, px + pw + 50, py + 520 + k * 110], 30, fill=(4, 5, 8))  # parmaklar
        d.rounded_rectangle([px - 50, py + 560, px + 8, py + 760], 30, fill=(4, 5, 8))                          # başparmak
        img = zoom(img, 1 + .1 * p, .5, .4); img = rain(img, t, (190, 200, 230), .5)
    elif name == "s6b":
        img = BG["street"].copy(); img = Image.blend(img, Image.new("RGB", (W, H), 0), .35)
        sh = math.sin(lt * 23) * 3
        img = head(img, W / 2 + sh, 820, 290, CYAN, 0)
        d = ImageDraw.Draw(img)
        d.rounded_rectangle([W / 2 + 200 + sh, 700, W / 2 + 280 + sh, 960], 20, fill=(10, 12, 16))  # telefon
        img = glow(img, lambda dd: dd.rounded_rectangle([W / 2 + 205 + sh, 705, W / 2 + 275 + sh, 955], 20, fill=180), (150, 200, 255), 25, .7)
        d = ImageDraw.Draw(img); d.ellipse([W / 2 + 170 + sh, 820, W / 2 + 300 + sh, 1080], fill=(3, 4, 7))  # el
        img = zoom(img, 1 + .12 * ease(p), .5, .45); img = rain(img, t)
    elif name == "s7a":
        img = BG["street"].copy()
        img = rim_figure(img, CYAN, 1.5, 10, cx=W / 2, gy=1500, h=260, facing="back")
        img = zoom(img, 1.5 - .5 * ease(p), .5, .72); img = rain(img, t)
    else:  # s7b yansıma
        img = vgrad((W, H), (4, 10, 16), (2, 4, 8))
        gx0, gy0, gx1, gy1 = 90, 260, 990, 1650
        glass = vgrad((gx1 - gx0, gy1 - gy0), (14, 40, 52), (6, 18, 26))
        img.paste(glass, (gx0, gy0))
        img = glow(img, lambda dd: dd.rectangle([gx0, gy0, gx1, gy1], outline=255, width=6), (60, 200, 220), 18, 1.0)
        refl = Image.new("RGB", (W, H), 0)
        sm = ease((t - S("23") - .1) / 1.4)
        refl = head(refl, W / 2 - 90, 820, 260, (60, 220, 230), 0, smile=sm, rim=1.6)
        img = ImageChops.add(img, Image.eval(refl, lambda v: int(v * .9)))
        # gerçek adam (arkadan, ön planda)
        d = ImageDraw.Draw(img)
        man = Image.new("RGB", (W, H), 0); man = head(man, W / 2 + 330, 1330, 230, (40, 160, 200), 0, rim=.9)
        mm = Image.new("L", (W, H), 0); dm = ImageDraw.Draw(mm); r, cx, cy = 230, W / 2 + 330, 1330
        dm.ellipse([cx - r * .9, cy - r * 1.1, cx + r * .9, cy + r * .75], fill=255); dm.ellipse([cx - r * .74, cy - r * .95, cx + r * .74, cy + r * 1.0], fill=255)
        dm.rectangle([cx - r * .38, cy + r * .6, cx + r * .38, cy + r * 1.5], fill=255); dm.ellipse([cx - r * 2.1, cy + r * 1.3, cx + r * 2.1, cy + r * 2.9], fill=255); dm.rectangle([cx - r * 2.1, cy + r * 2.1, cx + r * 2.1, H], fill=255)
        img = Image.composite(man, ImageChops.add(img, man), mm)
        # camda yağmur damlaları
        rnd = random.Random(9)
        lay = Image.new("L", (W, H), 0); dl = ImageDraw.Draw(lay)
        for i in range(160):
            x = rnd.uniform(gx0, gx1); y0 = rnd.uniform(gy0, gy1); sp = rnd.uniform(20, 140)
            y = gy0 + (y0 - gy0 + sp * t) % (gy1 - gy0); dl.line([x, y, x, y + rnd.uniform(10, 50)], fill=90, width=3)
        img = Image.composite(Image.new("RGB", (W, H), (150, 200, 220)), img, lay)
        img = zoom(img, 1 + .25 * ease(p), .42, .4)
        fo = TOTAL - 1.6
        if t > fo: img = Image.blend(img, Image.new("RGB", (W, H), 0), ease((t - fo) / 1.2))
    if t < .6: img = Image.blend(Image.new("RGB", (W, H), 0), img, t / .6)
    # sinematik son işlem: vinyet + gren
    img = Image.composite(img, Image.new("RGB", (W, H), 0), VIG.point(lambda v: 90 + int(v * 165 / 255)))
    noise = Image.effect_noise((W // 2, H // 2), 22).resize((W, H)).convert("RGB")
    img = Image.blend(img, ImageChops.overlay(img, noise), .25) if hasattr(ImageChops, "overlay") else img
    return img.tobytes()

FONT_B = "/usr/share/fonts/truetype/inter/Inter-Bold.ttf"
FONT_R = "/usr/share/fonts/truetype/inter/Inter-Regular.ttf"

def find_fonts():
    global FONT_B, FONT_R
    out = subprocess.run(["fc-match", "-f", "%{file}", "Inter:bold"], capture_output=True, text=True).stdout
    if out: FONT_B = out
    out = subprocess.run(["fc-match", "-f", "%{file}", "Inter:regular"], capture_output=True, text=True).stdout
    if out: FONT_R = out

def _winit():
    find_fonts(); init()

if __name__ == "__main__":
    find_fonts()
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "goruntu.mp4")
    only = [float(x) for x in sys.argv[2:]]  # test: belirli saniyelerin karesi
    if only:
        init()
        for s in only:
            Image.frombytes("RGB", (W, H), frame(int(s * FPS))).resize((360, 640)).save(os.path.join(HERE, f"test_{s:05.1f}.png"))
        sys.exit()
    N = int(TOTAL * FPS)
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    with Pool(os.cpu_count(), initializer=_winit) as pool:
        for i, b in enumerate(pool.imap(frame, range(N), chunksize=8)):
            ff.stdin.write(b)
            if i % 150 == 0: print(f"{i}/{N}", flush=True)
    ff.stdin.close(); ff.wait()
