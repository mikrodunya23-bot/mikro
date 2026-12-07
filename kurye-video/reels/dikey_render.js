const {chromium}=require('playwright');const {spawn}=require('child_process');
const [,,html,out,segsJ,nf]=process.argv;const segs=JSON.parse(segsJ);const FPS=30;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+html);await p.evaluate(()=>document.fonts.ready);
for(let t=0;t<300;t+=1){await p.evaluate(t=>seek(t),t);} await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1000);
const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',out]);
for(let f=0;f<+nf;f++){let tau=f/FPS,src=null,off=0;for(const [a,bb] of segs){const d=bb-a;if(tau<off+d){src=a+tau-off;break;}off+=d;}if(src===null){const l=segs[segs.length-1];src=l[1]-0.001;}
 await p.evaluate(t=>seek(t),src);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%300==0)console.log(out,f);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',out);})();
