const {chromium}=require('playwright');
const OUT=process.argv[3]||'/home/user/mikro/kurye-video/reels/hikaye';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file:///home/user/mikro/kurye-video/video/animasyon_dikey.html');await p.evaluate(()=>document.fonts.ready);
await p.addScriptTag({path:process.argv[2]||(__dirname+'/story_slides.js')});
for(let t=0;t<250;t+=2){await p.evaluate(t=>seek(t),t);}await p.waitForTimeout(800);
for(const k of await p.evaluate(()=>Object.keys(SL))){
 await p.evaluate((k)=>{seek(150);SC.forEach(s=>s.el.style.display='none');
  document.getElementById('secTag').style.display='none';document.getElementById('counter').style.display='none';
  let o=document.getElementById('ov');if(!o){o=document.createElement('div');o.id='ov';o.style.cssText='position:absolute;inset:0;z-index:80';document.getElementById('stage').appendChild(o);}
  o.innerHTML=SL[k];},k);
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:`${OUT}/${k}.png`});console.log(k);}
await b.close();})();
