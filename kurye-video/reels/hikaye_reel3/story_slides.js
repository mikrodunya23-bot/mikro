const ST=`<style>
.dk{-webkit-text-stroke:12px #0d1b3d;paint-order:stroke fill;text-shadow:0 10px 0 rgba(0,0,0,.45)}
.pn{background:#fff;color:#0d1b3d;border-radius:34px;box-shadow:0 14px 0 rgba(0,0,0,.4);padding:30px 56px 38px;text-align:center}
.pl{background:#ffcc00;color:#0d1b3d;border-radius:20px;box-shadow:0 10px 0 rgba(0,0,0,.4);padding:10px 40px 16px}
.shade{background:radial-gradient(ellipse 700px 900px at 50% 40%,rgba(5,10,25,.55),transparent 75%)}
.rw{display:flex;align-items:center;gap:24px;font-size:58px;line-height:1.45;text-align:left}
</style>`;
window.SL={
 h1:ST+`<div class="c shade" style="left:540px;top:960px;width:1080px;height:1920px"></div>
  <div class="c pl" style="left:540px;top:280px;font-size:76px">😂 MÜŞTERİ HALLERİ</div>
  <div class="c pn" style="left:540px;top:620px;font-size:118px;line-height:1.08">EN SİNİR<br>BOZUCU MÜŞTERİ<br><span style="color:#e0362c">HANGİSİ?</span></div>
  <div class="c pl" style="left:540px;top:960px;font-size:80px">👇 OYUNU VER 👇</div>
  ${[[-430,-560,-15],[430,-520,12]].map(p=>`<div class="c dk gold" style="left:${540+p[0]}px;top:${960+p[1]}px;font-size:170px;transform:translate(-50%,-50%) rotate(${p[2]}deg)">?</div>`).join('')}
  ${C('sus','down',540,1480,440)}`,
 h2end:ST+`<div class="c" style="left:540px;top:960px;width:1080px;height:1920px;background:rgba(13,27,61,.95)"></div>
  <div class="c dk gold" style="left:540px;top:600px;font-size:170px;text-align:center;line-height:1.02">SENİN DE<br>BAŞINA<br>GELDİ Mİ?</div>
  <div class="c pn" style="left:540px;top:1000px;font-size:84px;padding:20px 50px 28px">DEVAMI REELS'TE 👆</div>
  ${C('tired','down',540,1400,400,sweat)}`,
 h3:ST+`<div class="c shade" style="left:540px;top:960px;width:1080px;height:1920px"></div>
  <div class="c pl" style="left:540px;top:250px;font-size:80px;background:#ff3b30;color:#fff">🔴 YENİ VİDEO YAYINDA</div>
  <div class="c pn" style="left:540px;top:760px;width:920px;padding:30px 50px 36px">
    <div style="font-size:76px;margin-bottom:14px">KURYELERİN MÜŞTERİ HALLERİ</div>
    <div class="rw"><span class="emo">🛗</span><span>"Asansöre bırakın" diyen</span></div>
    <div class="rw"><span class="emo">🏠</span><span>Adres tarifine "ev" yazan</span></div>
    <div class="rw"><span class="emo">📞</span><span>"Beni ara" deyip açmayan</span></div>
    <div class="rw"><span class="emo">📍</span><span>Konumu parka atan</span></div>
    <div class="rw"><span class="emo">🏋️</span><span>Asansörsüz 5. kat + 4 su</span></div></div>
  <div class="c pl" style="left:540px;top:1250px;font-size:80px">👇 İZLEMEK İÇİN DOKUN 👇</div>
  ${C('happy','wave',830,1640,330)}`
};
