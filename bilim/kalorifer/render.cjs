// node render.cjs <frames_dir>  -> 30fps JPEG frames of player.html (1080x1920, silent)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(__dirname,'player.html'));await p.evaluate(()=>document.fonts.ready);
const D=await p.evaluate(()=>window.DURATION), N=Math.round(D*30);
console.log('duration',D,'frames',N);
for(let i=0;i<N;i++){await p.evaluate(t=>window.seek(t),i/30);await p.screenshot({path:`${out}/f${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});
 if(i%150===0)console.log(i,'/',N);}
await b.close();})();
