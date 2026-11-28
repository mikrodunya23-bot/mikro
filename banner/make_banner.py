from PIL import Image, ImageFilter, ImageEnhance, ImageDraw
src=Image.open('/home/user/mikro/banner/original.jpg').convert('RGB')
W,H=2560,1440
# background: cover-scaled, blurred, darkened
s=H/src.height
bg=src.resize((int(src.width*s),H),Image.LANCZOS)
x=(bg.width-W)//2
bg=bg.crop((x,0,x+W,H)).filter(ImageFilter.GaussianBlur(40))
bg=ImageEnhance.Brightness(bg).enhance(0.45)
import random
random.seed(7)
# vertical darkening toward top/bottom edges
dark=Image.new('RGB',(W,H),(4,6,18)); vm=Image.new('L',(W,H)); vd=ImageDraw.Draw(vm)
for yy in range(H):
    t=abs(yy-H/2)/(H/2); vd.line([(0,yy),(W,yy)],fill=int(235*max(0,(t-0.25)/0.75)**1.2))
bg=Image.composite(dark,bg,vm)
sd=ImageDraw.Draw(bg)
for _ in range(900):
    xx,yy=random.randrange(W),random.randrange(H)
    b=random.randint(90,255); r=random.choice([0,0,0,0,1])
    c=(b,b,min(255,b+random.randint(0,40)))
    sd.ellipse([xx-r,yy-r,xx+r,yy+r],fill=c)
# main strip
mh=round(src.height*W/src.width)
main=src.resize((W,mh),Image.LANCZOS)
y0=(H-mh)//2
mask=Image.new('L',(W,mh),255); d=ImageDraw.Draw(mask)
f=160
for i in range(f):
    a=int(255*(i/f)**2)
    d.line([(0,i),(W,i)],fill=a); d.line([(0,mh-1-i),(W,mh-1-i)],fill=a)
bg.paste(main,(0,y0),mask)
bg.save('/home/user/mikro/banner/microverse-youtube-banner.jpg',quality=92,optimize=True)
# preview with safe areas
p=bg.copy(); d=ImageDraw.Draw(p)
d.rectangle([(W-1546)//2,(H-423)//2,(W+1546)//2,(H+423)//2],outline=(0,255,0),width=4)
d.rectangle([(W-2560)//2,(H-423)//2,(W+2560)//2,(H+423)//2],outline=(255,255,0),width=3)
p.resize((1280,720)).save('/home/user/mikro/banner/preview-safe-area.jpg',quality=85)
print(mh,y0)
