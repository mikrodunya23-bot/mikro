// Kapak: donma anı. Kardeşe yakın çekim, ön planda dev kumanda, üstte başlık.
const {chromium}=require('playwright');
const T=+(process.argv[2]||9),S=+(process.argv[3]||2.3),PX=+(process.argv[4]||690),PY=+(process.argv[5]||880);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/kumanda.html#nocap');await p.evaluate(()=>document.fonts.ready);
for(let t=0;t<36;t+=1){await p.evaluate(t=>seek(t),t);}await p.waitForTimeout(800);
await p.evaluate(([t,s,px,py])=>{seek(t);
 const $=id=>document.getElementById(id);
 ['osd','cap','banner','step'].forEach(i=>$(i).style.display='none');
 $('cam').setAttribute('transform','');
 ['adamL','fgA','fgK'].forEach(i=>$(i).style.display='none');
 $('world').setAttribute('transform',`translate(${540-px*s} ${900-py*s}) scale(${s})`);
 $('rem').setAttribute('transform','translate(860 1660) rotate(-22) scale(3.0)');
 $('grip').style.display='none';const g=$('glow');g.setAttribute('cx',0);g.setAttribute('cy',-112);g.setAttribute('opacity',1);g.setAttribute('stroke-width',9);
 const o=document.createElement('div');o.style.cssText='position:absolute;inset:0;z-index:90;font-family:Anton,"Noto Color Emoji";color:#0d1b3d;pointer-events:none';
 o.innerHTML=`
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 45% at 50% 52%,transparent 55%,rgba(13,27,61,.55))"></div>
  <div style="position:absolute;left:0;right:0;top:0;height:560px;background:linear-gradient(180deg,rgba(13,27,61,.92),rgba(13,27,61,.7) 65%,transparent)"></div>
  <div style="position:absolute;left:50%;top:300px;transform:translate(-50%,-50%);text-align:center;white-space:nowrap;line-height:1.08">
    <div style="font-size:92px;color:#fff;-webkit-text-stroke:0;text-shadow:0 8px 0 rgba(0,0,0,.45)">KUMANDA TV'Yİ DEĞİL</div>
    <div style="display:inline-block;margin-top:18px;background:#ffcc00;font-size:96px;padding:6px 34px 14px;border-radius:24px;transform:rotate(-2deg);box-shadow:0 12px 0 rgba(0,0,0,.45)">KARDEŞİMİ DURDURDU 😳</div>
  </div>
  <div style="position:absolute;left:50%;top:540px;transform:translateX(-50%);white-space:nowrap;background:rgba(0,0,0,.65);color:#7CFF7C;font-family:VT323,monospace;font-size:96px;padding:0 26px;border-radius:12px;letter-spacing:4px">❚❚ DURAKLATILDI</div>`;
 $('stage').appendChild(o);},[T,S,PX,PY]);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:process.argv[6]||__dirname+'/kapak.png'});await b.close();console.log('ok');})();
