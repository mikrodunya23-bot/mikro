window.SL={
 h1:`<div class="c tag" style="left:540px;top:260px;font-size:64px">🛵 KURYE HAYATI</div>
  <div class="c ol" style="left:540px;top:560px;font-size:132px;text-align:center;line-height:1.08">BİR KURYE<br>AYDA <span class="gold">NE KADAR</span><br>KAZANIR?</div>
  <div class="c ols" style="left:540px;top:860px;font-size:64px">👇 TAHMİNİNİ SEÇ 👇</div>
  ${C('sus','helmet',540,1440,460)}
  ${[[-400,-560,-15],[400,-520,12]].map(p=>`<div class="c ol red" style="left:${540+p[0]}px;top:${960+p[1]}px;font-size:150px;transform:translate(-50%,-50%) rotate(${p[2]}deg)">?</div>`).join('')}`,
 h2end:`<div class="c" style="left:540px;top:960px;width:1080px;height:1920px;background:rgba(13,27,61,.92)"></div>
  <div class="c ol gold" style="left:540px;top:640px;font-size:150px;text-align:center;line-height:1.05">45 BİN<br>NEREYE<br>GİTTİ?</div>
  <div class="c tag" style="left:540px;top:1000px;font-size:72px">CEVABI REELS'TE 👆</div>
  ${C('happy','wave',540,1380,400)}`,
 h3:`<svg class="c" style="left:540px;top:760px;width:2600px;height:2600px" viewBox="-100 -100 200 200">${Array.from({length:18},(_,i)=>`<path d="M0 0 L${(Math.cos(i*Math.PI/9)*140).toFixed(1)} ${(Math.sin(i*Math.PI/9)*140).toFixed(1)} L${(Math.cos(i*Math.PI/9+.12)*140).toFixed(1)} ${(Math.sin(i*Math.PI/9+.12)*140).toFixed(1)}Z" fill="rgba(255,204,0,.13)"/>`).join('')}</svg>
  <div class="c tag" style="left:540px;top:260px;font-size:72px;background:#ff3b30;color:#fff">🔴 YENİ VİDEO YAYINDA</div>
  <div class="c ols" style="left:540px;top:440px;font-size:72px">GEÇEN AY HAKEDİŞİM</div>
  <div class="c ol green" style="left:540px;top:580px;font-size:150px">102.000 TL</div>
  <div class="c" style="left:540px;top:580px;width:760px;height:28px;background:#ff3b30;border:6px solid #fff;border-radius:14px;transform:translate(-50%,-50%) rotate(-8deg)"></div>
  <div class="c ols" style="left:540px;top:760px;font-size:72px">CEBİME KALAN</div>
  <div class="c ol gold" style="left:540px;top:900px;font-size:190px">57.068 TL</div>
  <div class="c ols" style="left:540px;top:1120px;font-size:62px">👇 İZLEMEK İÇİN DOKUN 👇</div>
  ${C('star','up',820,1560,380)}`
};
