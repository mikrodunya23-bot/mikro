const ST=`<style>
.dk{-webkit-text-stroke:12px #0d1b3d;paint-order:stroke fill;text-shadow:0 10px 0 rgba(0,0,0,.45)}
.pn{background:#fff;color:#0d1b3d;border-radius:34px;box-shadow:0 14px 0 rgba(0,0,0,.4);padding:30px 56px 38px;text-align:center}
.pl{background:#ffcc00;color:#0d1b3d;border-radius:20px;box-shadow:0 10px 0 rgba(0,0,0,.4);padding:10px 40px 16px}
.shade{background:radial-gradient(ellipse 700px 900px at 50% 40%,rgba(5,10,25,.55),transparent 75%)}
</style>`;
window.SL={
 h1:ST+`<div class="c shade" style="left:540px;top:960px;width:1080px;height:1920px"></div>
  <div class="c pl" style="left:540px;top:280px;font-size:76px">🛵 KURYE HAYATI</div>
  <div class="c pn" style="left:540px;top:620px;font-size:128px;line-height:1.08">BİR KURYE<br>AYDA <span style="color:#e0362c">NE KADAR</span><br>KAZANIR?</div>
  <div class="c pl" style="left:540px;top:960px;font-size:80px">👇 TAHMİNİNİ SEÇ 👇</div>
  ${[[-430,-560,-15],[430,-520,12]].map(p=>`<div class="c dk gold" style="left:${540+p[0]}px;top:${960+p[1]}px;font-size:170px;transform:translate(-50%,-50%) rotate(${p[2]}deg)">?</div>`).join('')}
  ${C('sus','helmet',540,1480,440)}`,
 h2end:ST+`<div class="c" style="left:540px;top:960px;width:1080px;height:1920px;background:rgba(13,27,61,.95)"></div>
  <div class="c dk gold" style="left:540px;top:620px;font-size:190px;text-align:center;line-height:1.02">45 BİN<br>NEREYE<br>GİTTİ?</div>
  <div class="c pn" style="left:540px;top:1030px;font-size:84px;padding:20px 50px 28px">CEVABI REELS'TE 👆</div>
  ${C('happy','wave',540,1420,400)}`,
 h3:ST+`<svg class="c" style="left:540px;top:760px;width:2600px;height:2600px" viewBox="-100 -100 200 200">${Array.from({length:18},(_,i)=>`<path d="M0 0 L${(Math.cos(i*Math.PI/9)*140).toFixed(1)} ${(Math.sin(i*Math.PI/9)*140).toFixed(1)} L${(Math.cos(i*Math.PI/9+.12)*140).toFixed(1)} ${(Math.sin(i*Math.PI/9+.12)*140).toFixed(1)}Z" fill="rgba(255,204,0,.06)"/>`).join('')}</svg>
  <div class="c shade" style="left:540px;top:960px;width:1080px;height:1920px"></div>
  <div class="c pl" style="left:540px;top:250px;font-size:80px;background:#ff3b30;color:#fff">🔴 YENİ VİDEO YAYINDA</div>
  <div class="c pn" style="left:540px;top:700px;width:900px;padding:26px 30px 34px">
    <div style="font-size:64px">GEÇEN AY HAKEDİŞİM</div>
    <div style="position:relative;font-size:150px;line-height:1.05;color:#1aa64a">102.000 TL<div style="position:absolute;left:4%;right:4%;top:50%;height:22px;background:#e0362c;border-radius:11px;transform:rotate(-7deg)"></div></div>
    <div style="font-size:64px;margin-top:10px">CEBİME KALAN</div>
    <div style="font-size:190px;line-height:1.05;color:#e0362c">57.068 TL</div></div>
  <div class="c pl" style="left:540px;top:1170px;font-size:80px">👇 İZLEMEK İÇİN DOKUN 👇</div>
  ${C('star','up',820,1600,360)}`
};
