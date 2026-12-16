// Kapak seçenekleri: node kapak_secenek.js <A|B|C> <çıktı.png>
const {chromium}=require('playwright');
const V={
 A:{t:33.6,cam:[1.12,560,1080],top:215,title:`<div style="font-size:104px;color:#fff;text-shadow:0 8px 0 rgba(0,0,0,.5)">SON BAKLAVAYI</div><div style="display:inline-block;margin-top:14px;background:#e53935;color:#fff;font-size:120px;padding:4px 40px 14px;border-radius:24px;transform:rotate(-2deg);box-shadow:0 12px 0 rgba(0,0,0,.45)">KİM YEDİ? 😠</div>`,bottom:'ANNE TERLİĞİ ALDI 🩴'},
 B:{t:16.6,world:[2.0,690,900],tint:'rgba(255,80,140,.18)',osd:'◀◀ GERİ SAR',title:`<div style="font-size:96px;color:#fff;text-shadow:0 8px 0 rgba(0,0,0,.5)">KUMANDAYLA GERİ SARDIM</div><div style="display:inline-block;margin-top:14px;background:#ffcc00;font-size:104px;padding:4px 36px 14px;border-radius:24px;transform:rotate(-2deg);box-shadow:0 12px 0 rgba(0,0,0,.45)">BAKLAVA GERİ GELDİ 😱</div>`},
 C:{t:30.6,cam:[1.12,560,1080],top:215,title:`<div style="font-size:100px;color:#fff;text-shadow:0 8px 0 rgba(0,0,0,.5)">ANNEMİ</div><div style="display:inline-block;margin-top:14px;background:#ffcc00;font-size:124px;padding:4px 40px 14px;border-radius:24px;transform:rotate(-2deg);box-shadow:0 12px 0 rgba(0,0,0,.45)">SESSİZE ALDIM 🔇</div>`,bottom:'SONRA NE OLDU? 😬'},
};
const v=V[process.argv[2]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/kumanda.html#nocap');await p.evaluate(()=>document.fonts.ready);
for(let t=0;t<36;t+=1){await p.evaluate(t=>seek(t),t);}await p.waitForTimeout(800);
await p.evaluate(v=>{seek(v.t);const $=id=>document.getElementById(id);
 ['osd','cap','banner','step'].forEach(i=>$(i).style.display='none');
 $('cam').setAttribute('transform',v.cam?`translate(${540-v.cam[1]*v.cam[0]} ${1000-v.cam[2]*v.cam[0]}) scale(${v.cam[0]})`:'');
 if(v.world){['adamL','fgA','fgK','remL'].forEach(i=>$(i).style.display='none');$('world').setAttribute('transform',`translate(${540-v.world[1]*v.world[0]} ${1050-v.world[2]*v.world[0]}) scale(${v.world[0]})`);}
 const o=document.createElement('div');o.style.cssText='position:absolute;inset:0;z-index:90;font-family:Anton,"Noto Color Emoji";color:#0d1b3d';
 o.innerHTML=(v.tint?`<div style="position:absolute;inset:0;background:${v.tint};mix-blend-mode:multiply"></div>`:'')+
 `<div style="position:absolute;left:0;right:0;top:0;height:${v.top?440:600}px;background:linear-gradient(180deg,rgba(13,27,61,.92),rgba(13,27,61,.65) 65%,transparent)"></div>
  <div style="position:absolute;left:50%;top:${v.top||310}px;transform:translate(-50%,-50%);text-align:center;white-space:nowrap;line-height:1.08">${v.title}</div>`+
 (v.osd?`<div style="position:absolute;left:50%;top:560px;transform:translateX(-50%);background:rgba(0,0,0,.6);color:#7CFF7C;font-family:VT323,monospace;font-size:100px;padding:0 30px;border-radius:12px;white-space:nowrap">${v.osd}</div>`:'')+
 (v.bottom?`<div style="position:absolute;left:0;right:0;top:1500px;height:150px;background:#ffcc00;box-shadow:0 -8px 0 rgba(0,0,0,.25)"></div><div style="position:absolute;left:50%;top:1575px;transform:translate(-50%,-50%);font-size:92px;white-space:nowrap">${v.bottom}</div>`:'');
 $('stage').appendChild(o);},v);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:process.argv[3]});await b.close();})();
