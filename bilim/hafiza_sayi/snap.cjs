// node snap.cjs <out_dir> t1 t2 ...  -> PNG frames at given times (1080x1920)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [out,...ts]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('LOG',m.text())});
await p.goto('file://'+path.resolve(__dirname,'player.html'));await p.evaluate(()=>document.fonts.ready);
console.log('dur',await p.evaluate(()=>window.DURATION));
for(const t of ts){await p.evaluate(t=>window.seek(t),+t);await p.screenshot({path:`${out}/s_${t}.png`});}
await b.close();})();
