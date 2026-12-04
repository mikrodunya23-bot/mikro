"""6 bölümü yatay (1920x1080) tek YouTube videosunda birleştirir: açılış kartı + her bölüm için başlık kartı ve
yan panelli bölüm + bitiş ekranı kartı. Bölüm sürelerini bolumler.txt'ye (YouTube bölüm zaman damgaları) yazar.
Kullanım: python3 birlestir.py [--test]"""
import os, subprocess, sys
B = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(B, "..")
EPS = [("01-what-if-you-met-yourself/comic/what-if-you-met-yourself-ep1-comic.mp4", "Strangers"),
       ("02-hes-already-home/comic/what-if-you-met-yourself-part2.mp4", "He's Already Home"),
       ("03-every-mirror-is-a-door/comic/what-if-you-met-yourself-part3.mp4", "Every Mirror Is a Door"),
       ("04-only-you-would-know/comic/what-if-you-met-yourself-part4.mp4", "Only You Would Know"),
       ("05-the-glass-works-both-ways/comic/what-if-you-met-yourself-part5.mp4", "The Glass Works Both Ways"),
       ("06-still-smiling/comic/what-if-you-met-yourself-part6.mp4", "Still Smiling")]
HIT = os.path.join(R, "02-hes-already-home/ses/sfx/hit.mp3")
RISER = os.path.join(R, "02-hes-already-home/ses/sfx/riser.mp3")
FON = os.path.join(R, "01-what-if-you-met-yourself/ses/sfx/muzik_fon.mp3")
ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-ac", "2"]
TEST = "--test" in sys.argv
def run(a): subprocess.run(["ffmpeg", "-y", "-v", "error"] + a, check=True)
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))

def card(png, out, secs, sound, fade_in=True):
    vf = f"fade=t=in:st=0:d=0.4,fade=t=out:st={secs - .4}:d=0.4" if fade_in else f"fade=t=out:st={secs - .4}:d=0.4"
    run(["-loop", "1", "-t", str(secs), "-i", png, "-i", sound, "-filter_complex",
         f"[0:v]scale=1920:1080,{vf},format=yuv420p[v];[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.5,apad,atrim=0:{secs},afade=t=out:st={secs - .6}:d=0.6[a]",
         "-map", "[v]", "-map", "[a]"] + ENC + ["-t", str(secs), out])

def part(src, side, out, limit=None):
    fc = ("[0:v]split=2[a][b];[a]scale=1920:-2,crop=1920:1080,gblur=sigma=28,eq=brightness=-0.22:saturation=0.8[bg];"
          "[b]scale=608:1080[fg];[bg][fg]overlay=656:0[m];[m][1:v]overlay=0:0,format=yuv420p[v]")
    run(["-i", src, "-i", side, "-filter_complex", fc, "-map", "[v]", "-map", "0:a"] + ENC + (["-t", str(limit)] if limit else []) + [out])

P = os.path.join(B, "parcalar"); K = os.path.join(B, "kartlar")
segs = []
if TEST:
    part(os.path.join(R, EPS[0][0]), os.path.join(K, "side1.png"), os.path.join(P, "test.mp4"), 6); sys.exit()
card(os.path.join(K, "intro.png"), os.path.join(P, "00_intro.mp4"), 4.0, RISER); segs.append(("intro", os.path.join(P, "00_intro.mp4")))
for k, (src, title) in enumerate(EPS, 1):
    c = os.path.join(P, f"{k}a_kart.mp4"); card(os.path.join(K, f"part{k}.png"), c, 2.5, HIT); segs.append((f"card{k}", c))
    v = os.path.join(P, f"{k}b_bolum.mp4"); part(os.path.join(R, src), os.path.join(K, f"side{k}.png"), v); segs.append((f"ep{k}", v))
card(os.path.join(K, "end.png"), os.path.join(P, "99_end.mp4"), 12.0, FON); segs.append(("end", os.path.join(P, "99_end.mp4")))
lst = os.path.join(P, "liste.txt")
open(lst, "w").write("".join(f"file '{f}'\n" for _, f in segs))
out = os.path.join(B, "what-if-you-met-yourself-full-season.mp4")
run(["-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", out])
# YouTube bölümleri (kart başlangıcı = bölüm başlangıcı)
t, chap = 0.0, ["0:00 Intro"]
for name, f in segs:
    if name.startswith("card"):
        k = int(name[4:]); chap.append(f"{int(t // 60)}:{int(t % 60):02d} Part {k}: {EPS[k - 1][1]}")
    t += dur(f)
open(os.path.join(B, "bolumler.txt"), "w").write("\n".join(chap) + "\n")
print("\n".join(chap)); print("toplam", round(dur(out), 1), "sn")
