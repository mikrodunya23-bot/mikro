// node shot_h.cjs <art> <out.png>  (1920x1080 horizontal canvas)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [art,out]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+path.resolve(__dirname,'page_h.html')+'?art='+art);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:out});await b.close();})();
