"""Bölüm 1 v2: karakter referans görselleriyle sinematik motion-comic.
Kullanım: python3 render_v2.py [çıktı.mp4]   |   python3 render_v2.py x 3.0 12.5 ...  (test kareleri)
"""
import json, math, os, random, subprocess, sys
from functools import lru_cache
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
EP = os.path.join(HERE, "..")
W, H, FPS = 1080, 1920, 30
TL = json.load(open(os.path.join(EP, "ses", "zaman-cizelgesi-v2.json")))
TOTAL = TL["total"]; SEG = {s["id"]: s for s in TL["segments"]}
def S(i, k="start"): return SEG[i][k]

REF1 = Image.open(os.path.join(EP, "karakter", "referans-1-karakter-sayfasi.jpg")).convert("RGB")
REF2 = Image.open(os.path.join(EP, "karakter", "referans-2-ikizler.jpg")).convert("RGB")
A = REF1.crop((0, 0, 744, 1312))          # ön portre (≈9:16)
B = REF1.crop((747, 0, 1199, 655))        # 3/4 görünüm
C = REF1.crop((747, 657, 1199, 1312))     # profil (sağa bakıyor)
A_MOUTH = ((320, 628), (470, 628))        # ağız köşeleri (A koordinatları)
CYAN = (60, 200, 255); MAG = (230, 70, 255)

def ease(x): x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def lerp(a, b, t): return a + (b - a) * t

# ---------- gülümseme bükme ----------
def warp_smile(img, corners, amt, sigma=30, lift=24):
    if amt <= 0.01: return img
    a = np.asarray(img).astype(np.float32); h, w = a.shape[:2]
    x0 = int(min(c[0] for c in corners) - 3 * sigma); x1 = int(max(c[0] for c in corners) + 3 * sigma)
    y0 = int(min(c[1] for c in corners) - 3 * sigma); y1 = int(max(c[1] for c in corners) + 3 * sigma)
    yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32)
    dx = np.zeros_like(xx); dy = np.zeros_like(yy)
    cxm = (corners[0][0] + corners[1][0]) / 2
    for cx, cy in corners:
        g = np.exp(-((xx - cx) ** 2 + (yy - cy) ** 2) / (2 * sigma ** 2)) * amt
        dy += -lift * g; dx += np.sign(cx - cxm) * lift * .45 * g
    sx = np.clip(xx - dx, 0, w - 1.001); sy = np.clip(yy - dy, 0, h - 1.001)
    ix, iy = sx.astype(int), sy.astype(int); fx, fy = (sx - ix)[..., None], (sy - iy)[..., None]
    p = a[iy, ix] * (1 - fx) * (1 - fy) + a[iy, ix + 1] * fx * (1 - fy) + a[iy + 1, ix] * (1 - fx) * fy + a[iy + 1, ix + 1] * fx * fy
    out = a.copy(); out[y0:y1, x0:x1] = p
    return Image.fromarray(out.clip(0, 255).astype(np.uint8))

@lru_cache(maxsize=64)
def A_smile(level, flip=False):
    img = warp_smile(A, A_MOUTH, level / 20)
    return ImageOps.mirror(img) if flip else img
def A_s(amt, flip=False): return A_smile(int(round(max(0, min(1, amt)) * 20)), flip)

# ---------- görüntü yardımcıları ----------
def grade(img, tint, amt=.28, contrast=1.08, bright=1.0, sat=1.0):
    if sat != 1.0: img = ImageEnhance.Color(img).enhance(sat)
    img = ImageEnhance.Contrast(img).enhance(contrast)
    if bright != 1.0: img = ImageEnhance.Brightness(img).enhance(bright)
    if tint: img = Image.blend(img, ImageChops.multiply(img, Image.new("RGB", img.size, tint)).point(lambda v: min(255, int(v * 1.9))), amt)
    return img

def kb(src, box0, box1, p, size=(W, H)):
    """box: (cx, cy, genişlik) kaynak koordinatında; çıktı oranı size'a göre."""
    cx, cy, bw = (lerp(box0[i], box1[i], p) for i in range(3))
    bh = bw * size[1] / size[0]
    sw, shh = src.size
    if bh > shh: bh = shh; bw = bh * size[0] / size[1]
    if bw > sw: bw = sw; bh = bw * size[1] / size[0]
    cx = min(max(cx, bw / 2), sw - bw / 2); cy = min(max(cy, bh / 2), shh - bh / 2)
    out = src.resize(size, Image.LANCZOS, box=(cx - bw / 2, cy - bh / 2, cx + bw / 2, cy + bh / 2))
    return out.filter(ImageFilter.UnsharpMask(2, 60, 2))

def shake(lt, amp, f=17): return (math.sin(lt * f) * amp + math.sin(lt * f * 2.3) * amp * .5, math.cos(lt * f * 1.3) * amp)

RAIN = [(random.Random(i).uniform(-200, W + 200), random.Random(i * 7).uniform(0, H), random.Random(i * 3).uniform(1500, 2600), random.Random(i * 5).uniform(40, 110), random.Random(i * 11).uniform(.2, .7)) for i in range(380)]
def rain(img, t, color=(180, 210, 255), amt=1.0):
    lay = Image.new("L", img.size, 0); d = ImageDraw.Draw(lay)
    for x, y, v, ln, a in RAIN[: int(len(RAIN) * amt)]:
        yy = (y + v * t) % (H + 200) - 100; xx = x - yy * .08
        d.line([xx, yy, xx - ln * .08, yy + ln], fill=int(255 * a * .5), width=2)
    return Image.composite(Image.new("RGB", img.size, color), img, lay)

VIG = None
def finish(img, n):
    img = Image.composite(img, Image.new("RGB", (W, H), 0), VIG)
    noise = Image.effect_noise((W // 3, H // 3), 30).resize((W, H)).convert("RGB")
    return Image.blend(img, ImageChops.overlay(img, noise), .18)

def black(img, a): return Image.blend(img, Image.new("RGB", img.size, 0), max(0, min(1, a)))
def flash(img, a, col=(255, 255, 255)): return Image.blend(img, Image.new("RGB", img.size, col), max(0, min(1, a)))

FONT_B = FONT_R = None
def fonts():
    global FONT_B, FONT_R
    FONT_B = subprocess.run(["fc-match", "-f", "%{file}", "Inter:bold"], capture_output=True, text=True).stdout
    FONT_R = subprocess.run(["fc-match", "-f", "%{file}", "Inter:regular"], capture_output=True, text=True).stdout

# ---------- çekimler ----------
def sh_open(lt, p, t):                     # 01 sokak: ana karakter, odak açılır
    img = kb(A, (372, 700, 744), (372, 600, 600), ease(p))
    img = grade(img, CYAN, .22)
    bl = max(0, 1 - lt / 1.6) * 14
    if bl > .3: img = img.filter(ImageFilter.GaussianBlur(bl))
    return rain(img, t)

def sh_reveal(lt, p, t):                   # 02 "exactly like you": profil + aynası yüz yüze
    can = Image.new("RGB", (W, H), (4, 6, 16))
    bg = kb(REF2, (600, 656, 1199), (600, 656, 1100), p).filter(ImageFilter.GaussianBlur(18))
    can = Image.blend(can, bg, .55)
    face = C.crop((40, 60, 452, 655))      # 412x595
    fw = 660; fh = int(face.height * fw / face.width)
    f1 = grade(face.resize((fw, fh), Image.LANCZOS), CYAN, .25)
    f2 = grade(ImageOps.mirror(face).resize((fw, fh), Image.LANCZOS), MAG, .3)
    gap = int(lerp(120, 10, ease(p)))
    y = (H - fh) // 2 + 40
    m = Image.linear_gradient("L").rotate(90).resize((fw, fh))       # yumuşak kenar
    can.paste(f1, (W // 2 - fw + 90 - gap, y), ImageOps.mirror(m).point(lambda v: min(255, v * 3)))
    can.paste(f2, (W // 2 - 90 + gap, y), m.point(lambda v: min(255, v * 3)))
    a = ease(lt / .7)
    can = black(can, 1 - a)
    return rain(can, t)

def sh_same(lt, p, t):                     # 03 "Same face. Same voice. Same everything."
    dur = S("04") - S("03"); k = lt / dur
    if k < .33:
        img = grade(kb(A, (394, 440, 420), (394, 440, 380), k / .33), CYAN, .25)
    elif k < .62:
        img = grade(kb(ImageOps.mirror(A), (350, 440, 420), (350, 440, 380), (k - .33) / .29), MAG, .3)
    else:                                  # yarım + yarım = kusursuz simetrik yüz
        L = A.crop((0, 0, 395, 1312)); comp = Image.new("RGB", (790, 1312)); comp.paste(L, (0, 0)); comp.paste(ImageOps.mirror(L), (395, 0))
        img = kb(comp, (395, 560, 700), (395, 560, 600), (k - .62) / .38)
        img = Image.blend(grade(img, CYAN, .22), grade(img, MAG, .25), .5)
        dd = ImageDraw.Draw(img); dd.line([W // 2, 0, W // 2, H], fill=(255, 255, 255), width=2)
    return rain(img, t, amt=.6)

def wide2(p, z0=1.0, z1=1.12):
    bg = kb(REF2, (600, 656, 738), (600, 656, 738), 0).filter(ImageFilter.GaussianBlur(30))
    bg = ImageEnhance.Brightness(bg).enhance(.55)
    fw = int(W * lerp(z0, z1, p)); fh = int(REF2.height * fw / REF2.width)
    f = REF2.resize((fw, fh), Image.LANCZOS)
    m = Image.new("L", (fw, fh), 0); ImageDraw.Draw(m).rectangle([0, 60, fw, fh - 60], fill=255); m = m.filter(ImageFilter.GaussianBlur(50))
    bg.paste(f, ((W - fw) // 2, (H - fh) // 2 - 40), m)
    return bg

def sh_stop(lt, p, t):                     # 04 "You stop. He stops."
    img = grade(wide2(ease(p)), None, 0, 1.06)
    if lt < .25: img = flash(img, .3 * (1 - lt / .25))
    return rain(img, t)

def sh_hands(lt, p, t):                    # 05-06 el taklidi: üstte sen, altta o (ayna)
    top = grade(kb(A, (372, 560, 744), (372, 540, 680), ease(p), (W, H // 2)), CYAN, .25)
    flipnow = t > S("06") - .1
    src = A if (flipnow and (S("06") - .1 < t < S("06") + .15)) else ImageOps.mirror(A)
    bot = grade(kb(src, (372, 560, 744), (372, 540, 680), ease(p), (W, H // 2)), MAG, .32)
    if t < S("06"): bot = ImageEnhance.Brightness(bot).enhance(.55)            # önce sadece sen
    img = Image.new("RGB", (W, H)); img.paste(top, (0, 0)); img.paste(bot, (0, H // 2))
    d = ImageDraw.Draw(img); d.line([0, H // 2, W, H // 2], fill=(255, 255, 255), width=3)
    hit = S("06", "end") + .05
    if hit < t < hit + .3: img = flash(img, .45 * (1 - (t - hit) / .3))
    if S("06") - .1 < t < S("06") + .25:                                         # ayna glitch
        o = int(40 * math.sin((t - S("06")) * 60)); img = ImageChops.offset(img, o, 0)
    return rain(img, t, amt=.7)

def sh_smile(lt, p, t):                    # 07-08 ikiz gülümser: "You're NOT supposed to be here."
    sm = ease((t - S("07") - .5) / 1.4) * .85
    img = kb(A_s(sm, True), (372, 560, 744), (372, 610, 520), ease(p))
    img = grade(img, MAG, .35, 1.12)
    return rain(img, t, (240, 190, 255), .6)

def sh_who(lt, p, t):                      # 09 "Who ARE you?" (ana karakter, şüpheli)
    img = grade(kb(REF2, (320, 520, 640), (320, 480, 520), ease(p)), CYAN, .18)
    return rain(img, t)

def sh_tomorrow(lt, p, t):                 # 10-11 korkmuş ikiz, aşırı yakın: "I'm you. From TOMORROW."
    sx, sy = shake(lt, 3 + 5 * p)
    img = kb(ImageOps.mirror(B), (154 + sx, 300 + sy, 330), (150 + sx, 245 + sy, 180), ease(p))
    img = grade(img, MAG, .35, 1.15)
    fl = (math.sin(lt * 31) > .7) * .08
    img = flash(img, fl, (255, 120, 255))
    hit = S("11", "end")
    if hit < t < hit + .25: img = flash(img, .5 * (1 - (t - hit) / .25))
    return rain(img, t, (240, 190, 255), .7)

def sh_laugh(lt, p, t):                    # 12 "You laugh."
    sx, sy = shake(lt, 4 * (1 - p), 30)
    img = kb(A_s(.35 * (1 - ease((p - .6) / .4))), (372 + sx, 600 + sy, 600), (372, 600, 560), p)
    return rain(grade(img, CYAN, .22), t)

def sh_whisper(lt, p, t):                  # 13-14 fısıltı: ikiz kulağına eğilir
    img = kb(REF2, (620, 656, 738), (740, 520, 470), ease(p))
    img = grade(img, MAG, .15, 1.1)
    return rain(img, t, amt=.5)

def sh_wake(lt, p, t):                     # 14 "you'll wake up in your bed..." soğuk, soluk ara görüntü
    img = kb(A, (372, 480, 560), (372, 470, 470), p)
    img = grade(img, (170, 190, 210), .3, .95, 1.15, .1)
    img = img.filter(ImageFilter.GaussianBlur(1.2))
    if lt < .35: img = flash(img, 1 - lt / .35)
    return img

def sh_stranger(lt, p, t):                 # 15 "...think you're a STRANGER." kimlik dağılır
    base = grade(kb(A, (372, 600, 680), (372, 600, 620), p), (170, 190, 210), .3, 1.0, 1.0, .05)
    k = ease((t - S("15") - .6) / 2.0)
    out = base
    for i, (ox, a) in enumerate(((-1, .35), (1, .35), (-2, .2), (2, .2))):
        out = Image.blend(out, ImageChops.offset(base, int(ox * 60 * k), 0), a * k)
    hit = S("15", "end") + .15
    if t > hit: out = black(flash(out, .6 * max(0, 1 - (t - hit) / .2)), ease((t - hit) / .5))
    return out

def sh_phone(lt, p, t):                    # 16-18 telefon: arayan "Me"
    bg = kb(REF2, (600, 656, 1199), (600, 640, 1050), p).filter(ImageFilter.GaussianBlur(26))
    img = ImageEnhance.Brightness(bg).enhance(.6)
    ring = t < S("18") + .3
    vib = math.sin(lt * 70) * 7 if ring and (lt % 1.0) < .6 else 0
    px, py, pw, ph = W / 2 - 240 + vib, 470, 480, 960
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([px - 14, py - 14, px + pw + 14, py + ph + 14], 74, fill=(18, 20, 26))
    scr = Image.linear_gradient("L").resize((pw, ph)); scr = Image.merge("RGB", (scr.point(lambda v: 30 - v // 12), scr.point(lambda v: 40 - v // 10), scr.point(lambda v: 64 - v // 6)))
    img.paste(scr, (int(px), int(py)))
    # arka planda karakterin bulanık yüzü ekranda yansır
    ghost = kb(A, (372, 520, 744), (372, 520, 744), 0, (pw, ph)).filter(ImageFilter.GaussianBlur(3))
    img.paste(Image.blend(img.crop((int(px), int(py), int(px) + pw, int(py) + ph)), ghost, .12), (int(px), int(py)))
    d = ImageDraw.Draw(img)
    f1 = ImageFont.truetype(FONT_R, 34); f2 = ImageFont.truetype(FONT_B, 92); f3 = ImageFont.truetype(FONT_R, 40)
    d.text((px + pw / 2, py + 170), "incoming call" if ring else "00:0%d" % int(t - S("18") - .3), font=f1, fill=(170, 180, 200) if ring else (120, 230, 150), anchor="mm")
    d.text((px + pw / 2, py + 290), "Me", font=f2, fill=(255, 255, 255), anchor="mm")
    d.text((px + pw / 2, py + 380), "+1 (555) 014-2271", font=f3, fill=(200, 210, 230), anchor="mm")
    pulse = (math.sin(lt * 8) + 1) / 2 if ring else 0
    for bx, c in ((px + 115, (230, 50, 60)), (px + pw - 115, (40, 200, 90))):
        r = 52 + 6 * pulse
        d.ellipse([bx - r, py + ph - 150 - r, bx + r, py + ph - 150 + r], fill=c)
    img = kb(img, (W / 2, H / 2, W), (W / 2, H / 2 - 40, W * .86), ease(p))
    return rain(img, t, (190, 200, 230), .5)

def sh_listen(lt, p, t):                   # 18-19 kendi sesi: "Don't trust the person..."
    sx, sy = shake(lt, 2.5, 23)
    img = kb(A, (372 + sx, 520 + sy, 700), (372 + sx, 470 + sy, 470), ease(p))
    img = grade(img, CYAN, .25, 1.1)
    glow = Image.linear_gradient("L").rotate(-90).resize((W, H)).point(lambda v: int(v * .5 * (.8 + .2 * math.sin(lt * 9))))
    img = Image.composite(ImageChops.screen(img, Image.new("RGB", (W, H), (60, 120, 255))), img, glow)
    return rain(img, t)

def sh_lookup(lt, p, t):                   # 20 "You slowly look up." aşağıdan gözlere tilt
    img = kb(A, (372, 900, 600), (372, 470, 520), ease(p))
    return rain(grade(img, CYAN, .22), t)

def sh_empty(lt, p, t):                    # 21 "But the street is empty." fark ediş
    img = kb(B, (215, 330, 280), (235, 327, 368), ease(p))
    img = grade(img, CYAN, .2)
    return rain(img, t)

def sh_reflection(lt, p, t):               # 22-23 vitrindeki yansıma gülümser
    can = Image.new("RGB", (W, H), (3, 8, 14))
    sm = ease((t - S("23") - .05) / 1.2)
    gx0, gy0, gx1, gy1 = 70, 200, 1010, 1720
    face = kb(A_s(sm, True), (372, 580, 744), (372, 600, 600), ease(p), (gx1 - gx0, gy1 - gy0))
    face = grade(face, (80, 220, 230), .45, 1.05, .9)
    # cam: hafif dalga + çift yansıma
    face = Image.blend(face, ImageChops.offset(face, 9, 4), .18)
    can.paste(face, (gx0, gy0))
    lay = Image.new("L", (W, H), 0); dl = ImageDraw.Draw(lay); rnd = random.Random(9)
    for i in range(170):
        x = rnd.uniform(gx0, gx1); y0 = rnd.uniform(gy0, gy1); sp = rnd.uniform(25, 150)
        y = gy0 + (y0 - gy0 + sp * t) % (gy1 - gy0); dl.line([x, y, x + 1, y + rnd.uniform(14, 60)], fill=110, width=3)
    can = Image.composite(Image.new("RGB", (W, H), (170, 220, 235)), can, lay)
    d = ImageDraw.Draw(can); d.rectangle([gx0, gy0, gx1, gy1], outline=(70, 160, 180), width=5)
    # ön planda gerçek adamın omzu (karanlık, odak dışı)
    sh = kb(A, (372, 1150, 744), (372, 1150, 744), 0, (W, 700)).filter(ImageFilter.GaussianBlur(10))
    msk = Image.new("L", (W, 700), 0); ImageDraw.Draw(msk).ellipse([60, 40, W + 400, 1300], fill=255); msk = msk.filter(ImageFilter.GaussianBlur(40))
    can.paste(ImageEnhance.Brightness(sh).enhance(.3), (420, 1400), msk)
    can = kb(can, (W / 2, H / 2, W), (W / 2, H * .43, W * .8), ease(p))
    fo = TOTAL - 1.4
    if t > fo: can = black(can, ease((t - fo) / 1.1))
    return can

SHOTS = [
    (S("02") - .1, sh_open), (S("03") - .05, sh_reveal), (S("04") - .05, sh_same), (S("05") - .1, sh_stop),
    (S("07") - .05, sh_hands), (S("09") - .1, sh_smile), (S("10") - .05, sh_who), (S("12") - .05, sh_tomorrow),
    (S("13") - .05, sh_laugh), (S("14") + 1.3, sh_whisper), (S("15") - .05, sh_wake), (S("16") - 1.0, sh_stranger),
    (S("18") + .9, sh_phone), (S("20") - .1, sh_listen), (S("21") - .05, sh_lookup), (S("22") - .1, sh_empty),
    (TOTAL + 1, sh_reflection)]

def init():
    global VIG
    fonts()
    m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).ellipse([-260, -160, W + 260, H + 160], fill=255)
    VIG = m.filter(ImageFilter.GaussianBlur(230)).point(lambda v: 80 + int(v * 175 / 255))

def frame(n):
    t = n / FPS; st = 0
    for end, fn in SHOTS:
        if t < end: break
        st = end
    p = (t - st) / max(.01, end - st if end < TOTAL + 1 else TOTAL - st)
    img = fn(t - st, max(0, min(1, p)), t)
    if t < .5: img = black(img, 1 - t / .5)
    return finish(img, n).tobytes()

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "goruntu-v2.mp4")
    if len(sys.argv) > 2:
        init()
        for s in map(float, sys.argv[2:]):
            Image.frombytes("RGB", (W, H), frame(int(s * FPS))).resize((360, 640)).save(os.path.join(HERE, f"test_{s:05.1f}.png"))
        sys.exit()
    N = int(TOTAL * FPS)
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    with Pool(os.cpu_count(), initializer=init) as pool:
        for i, b in enumerate(pool.imap(frame, range(N), chunksize=6)):
            ff.stdin.write(b)
            if i % 300 == 0: print(f"{i}/{N}", flush=True)
    ff.stdin.close(); ff.wait()
