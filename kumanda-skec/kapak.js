// Kapak: kumanda.html'den bir kare alır, üstüne başlık yazıları ekler.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/kumanda.html#nocap');await p.evaluate(()=>document.fonts.ready);
for(let t=0;t<36;t+=1){await p.evaluate(t=>seek(t),t);}await p.waitForTimeout(800);
await p.evaluate(t=>{seek(t);
 document.getElementById('osd').style.display='none';document.getElementById('cap').style.display='none';
 document.getElementById('cam').setAttribute('transform','');
 const o=document.createElement('div');o.style.cssText='position:absolute;inset:0;z-index:90;font-family:Anton,"Noto Color Emoji";color:#0d1b3d';
 o.innerHTML=`
  <div style="position:absolute;left:0;right:0;top:0;height:640px;background:linear-gradient(180deg,rgba(13,27,61,.85),rgba(13,27,61,.55) 70%,transparent)"></div>
  <div style="position:absolute;left:50%;top:250px;transform:translate(-50%,-50%) rotate(-2deg);background:#e53935;color:#fff;font-size:76px;padding:8px 36px 16px;border-radius:20px;box-shadow:0 12px 0 rgba(0,0,0,.4);white-space:nowrap">📺 KUMANDA ÇALIŞMIYORSA…</div>
  <div style="position:absolute;left:50%;top:440px;transform:translate(-50%,-50%);background:#fff;font-size:100px;line-height:1.05;padding:16px 46px 24px;border-radius:28px;box-shadow:0 12px 0 rgba(0,0,0,.4);text-align:center;white-space:nowrap">BU TUŞLARA <span style="color:#e53935">BASMAYIN!</span></div>
  <div style="position:absolute;left:0;right:0;top:1500px;height:150px;background:#ffcc00;box-shadow:0 -8px 0 rgba(0,0,0,.25)"></div>
  <div style="position:absolute;left:50%;top:1575px;transform:translate(-50%,-50%);font-size:88px;white-space:nowrap">HER TUŞ = YENİ BİR BELA 😅</div>`;
 document.getElementById('stage').appendChild(o);},33.6);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:__dirname+'/kapak.png'});await b.close();console.log('ok');})();
