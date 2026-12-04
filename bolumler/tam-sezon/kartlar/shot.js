const {chromium}=require('playwright'); const path=require('path');
const jobs=[["side",1,"STILL SMILING?"]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const list=JSON.parse(process.argv[2]);
for(const [m,n,t,out] of list){
 await p.goto('file://'+path.join(__dirname,'kart.html')+'?m='+m+'&n='+n+'&t='+encodeURIComponent(t));
 await p.waitForFunction(()=>window.__ready===true); await p.waitForTimeout(150);
 await p.locator('#s').screenshot({path:path.join(__dirname,out),omitBackground:m==='side'});
}
await b.close();})();
