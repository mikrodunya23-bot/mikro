import json, subprocess, sys
SP = '/tmp/claude-0/-home-user-mikro/c0af6420-4c33-5e5c-9a8d-68935206a222/scratchpad'
SRC = '/home/user/mikro/kurye-video/video/kurye_video.mp4'
OUT = '/home/user/mikro/kurye-video/reels'
W = [x for x in json.load(open(SP + '/ses/new_stt.json'))['words'] if x['type'] == 'word']

REELS = [
    ('reel1_cebime_ne_kaliyor', 'AYDA 100 BİN KAZANIYORUM\\NAMA CEBİME NE KALIYOR?', [(0.0, 13.55), (162.5, 188.95)]),
    ('reel2_masraflar', 'KURYE MASRAFLARI\\NTEK TEK HESAPLADIM', [(117.7, 172.1)]),
    ('reel3_musteri_halleri', 'KURYELERİN\\NMÜŞTERİ HALLERİ', [(196.4, 242.7)]),
]
FIX = {'Migros': 'Magros', "Taksi'de": "Taxi'de"}

def up(x):
    return x.replace('i','İ').replace('ı','I').upper()

def ts(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"

def words_in(segs):
    out = []; off = 0
    for a, b in segs:
        ws = [dict(w) for w in W if a <= w['start'] < b - 0.05]
        # merge "hak ediş..."
        m = []
        for w in ws:
            if m and m[-1]['text'].lower() == 'hak' and w['text'].lower().startswith('ediş'):
                m[-1]['text'] = 'hak' + w['text']; m[-1]['end'] = w['end']; continue
            w['text'] = FIX.get(w['text'], w['text']); m.append(w)
        for w in m:
            out.append({'text': w['text'], 's': w['start'] - a + off, 'e': min(w['end'], b) - a + off, 'seg_end': b - a + off})
        off += b - a
    return out, off

def groups(ws):
    g = []; cur = []
    for k, w in enumerate(ws):
        cur.append(w)
        nxt = ws[k + 1]['text'].lower() if k + 1 < len(ws) else ''
        if nxt.startswith('bin') and w['text'][-1] not in '.,?!:': continue
        if len(cur) >= 3 or w['text'][-1] in '.,?!:' or len(''.join(x['text'] for x in cur)) > 16:
            g.append(cur); cur = []
    if cur: g.append(cur)
    return g

def ass(title, ws, dur):
    hdr = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Title,Inter ExtraBold,74,&H00FFFFFF,&H00FFFFFF,&H002C45E8,&H002C45E8,1,0,0,0,100,100,0,0,3,22,0,8,60,60,250,1
Style: Cap,Inter ExtraBold,92,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,0,0,1,7,4,8,50,50,1300,1
Style: Foot,Inter ExtraBold,46,&H0000D7FF,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,0,0,1,4,0,8,50,50,1560,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = [f"Dialogue: 0,{ts(0)},{ts(dur)},Title,,0,0,0,,{{\\fad(200,0)}}{title}",
          f"Dialogue: 0,{ts(max(0, dur - 4))},{ts(dur)},Foot,,0,0,0,,{{\\fad(300,0)}}TAMAMI YOUTUBE KANALIMDA"]
    caps = []
    for g in groups(ws):
        for i, w in enumerate(g):
            s = w['s']
            e = g[i + 1]['s'] if i + 1 < len(g) else min(w['e'] + 0.35, w['seg_end'])
            parts = [('{\\c&H0000D7FF&}' + up(x['text']) + '{\\c&HFFFFFF&}') if j == i else up(x['text']) for j, x in enumerate(g)]
            pop = '{\\fscx108\\fscy108\\t(0,90,\\fscx100\\fscy100)}' if i == 0 else ''
            caps.append([s, e, pop + ' '.join(parts)])
    for k in range(len(caps) - 1):
        caps[k][1] = min(caps[k][1], caps[k + 1][0] - 0.01)
    for s, e, txt in caps:
        if e > s: ev.append(f"Dialogue: 1,{ts(s)},{ts(e)},Cap,,0,0,0,,{txt}")
    return hdr + '\n'.join(ev) + '\n'

for name, title, segs in REELS:
    if len(sys.argv) > 1 and name not in sys.argv[1:]: continue
    ws, dur = words_in(segs)
    ap = f'{SP}/reels/{name}.ass'; open(ap, 'w', encoding='utf-8').write(ass(title, ws, dur))
    ins = []; fc = []; n = len(segs)
    for i, (a, b) in enumerate(segs):
        fd = 0.06; ins += ['-ss', str(a), '-t', f'{b-a:.3f}', '-i', SRC]
        fc.append(f"[{i}:v]setpts=PTS-STARTPTS[v{i}]")
        fc.append(f"[{i}:a]asetpts=PTS-STARTPTS,afade=t=in:d={fd},afade=t=out:st={b-a-fd:.3f}:d={fd}[a{i}]")
    fc.append(''.join(f"[v{i}][a{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=1[cv][ca]")
    fc.append("[cv]split[b][f]")
    fc.append("[b]scale=-2:1920,crop=1080:1920,scale=270:480,boxblur=12:2,scale=1080:1920,eq=brightness=-0.25[bg]")
    fc.append("[f]scale=1080:-2[fg]")
    fc.append(f"[bg][fg]overlay=0:620,ass={ap}[vo]")
    fc.append(f"[ca]afade=t=out:st={dur-0.6:.2f}:d=0.6[ao]")
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[vo]', '-map', '[ao]',
                    '-c:v', 'libx264', '-preset', 'medium', '-threads', '4', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '30',
                    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', f'{OUT}/{name}.mp4'], check=True)
    print(name, round(dur, 1), 's')
