import subprocess
DUR = 36.0
# (dosya, başlangıç sn, ses seviyesi, [kırpma süresi])
CUES = [
 ("l1_t.wav", 0.40, 1.0), ("l2_t.wav", 3.90, 1.0), ("l3_t.wav", 11.20, 1.0),
 ("l4_t.wav", 21.65, 1.0), ("l5_t.wav", 23.95, 1.0), ("l6_t.wav", 25.90, 1.0),
 ("l7_t.wav", 28.30, 1.0, 1.80), ("l8_t.wav", 32.80, 1.0),
 ("sfx_slurp.mp3", 1.25, .35), ("sfx_slurp.mp3", 4.65, .35), ("sfx_slurp.mp3", 10.05, .4),
 ("sfx_click.mp3", 14.55, .7), ("sfx_rewind.mp3", 14.75, .55, 2.45), ("sfx_play.mp3", 18.35, .6),
 ("sfx_chomp.mp3", 20.35, .8), ("sfx_gulp.mp3", 20.95, .8),
 ("sfx_click.mp3", 29.98, .7), ("sfx_whoosh.mp3", 35.00, .8, 0.3), ("sfx_slap.mp3", 35.30, 1.0),
]
ins = ["-i", "sfx_room.mp3"]; fc = [f"[0:a]aloop=loop=3:size=2e9,atrim=0:35.3,volume=0.10,afade=t=out:st=35.2:d=0.1,aformat=sample_rates=44100:channel_layouts=stereo[r]"]
labs = ["[r]"]
for i, c in enumerate(CUES, 1):
    f, st, v = c[:3]; ins += ["-i", f]
    tr = f",atrim=0:{c[3]},afade=t=out:st={c[3]-0.03:.2f}:d=0.03" if len(c) > 3 else ""
    fc.append(f"[{i}:a]aformat=sample_rates=44100:channel_layouts=stereo{tr},volume={v},adelay={int(st*1000)}|{int(st*1000)}[a{i}]"); labs.append(f"[a{i}]")
fc.append("".join(labs) + f"amix=inputs={len(labs)}:normalize=0:duration=longest,atrim=0:{DUR},apad=whole_dur={DUR},alimiter=limit=0.95,loudnorm=I=-15:TP=-1.5:LRA=11[out]")
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *ins, "-filter_complex", ";".join(fc), "-map", "[out]", "-ar", "44100", "-c:a", "aac", "-b:a", "192k", "mix.m4a"], check=True)
for v, o in [("v_cap.mp4", "kumanda_altyazili.mp4"), ("v_nocap.mp4", "kumanda_altyazisiz.mp4")]:
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", v, "-i", "mix.m4a", "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "copy", "-t", str(DUR), "-movflags", "+faststart", f"/home/user/mikro/kumanda-skec/{o}"], check=True)
print("ok")
