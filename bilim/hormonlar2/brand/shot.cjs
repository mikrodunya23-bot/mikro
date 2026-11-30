// node shot.cjs <art> <out.png>
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [art,out]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+path.resolve(__dirname,'page.html')+'?art='+art);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:out});await b.close();})();
