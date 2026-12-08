const ST=`<style>
.dk{-webkit-text-stroke:12px #0d1b3d;paint-order:stroke fill;text-shadow:0 10px 0 rgba(0,0,0,.45)}
.pn{background:#fff;color:#0d1b3d;border-radius:34px;box-shadow:0 14px 0 rgba(0,0,0,.4);padding:30px 56px 38px;text-align:center}
.pl{background:#ffcc00;color:#0d1b3d;border-radius:20px;box-shadow:0 10px 0 rgba(0,0,0,.4);padding:10px 40px 16px}
.shade{background:radial-gradient(ellipse 700px 900px at 50% 40%,rgba(5,10,25,.55),transparent 75%)}
.rw{display:flex;justify-content:space-between;gap:40px;font-size:66px;line-height:1.35}
.rw b{color:#e0362c;font-weight:400}
</style>`;
window.SL={
 h1:ST+`<div class="c shade" style="left:540px;top:960px;width:1080px;height:1920px"></div>
  <div class="c pl" style="left:540px;top:280px;font-size:76px">🧮 KURYE MASRAFLARI</div>
  <div class="c pn" style="left:540px;top:620px;font-size:118px;line-height:1.08">KURYENİN<br><span style="color:#e0362c">EN BÜYÜK</span> MASRAFI<br>SENCE HANGİSİ?</div>
  <div class="c pl" style="left:540px;top:960px;font-size:80px">👇 TAHMİNİNİ SEÇ 👇</div>
  ${[[-430,-560,-15],[430,-520,12]].map(p=>`<div class="c dk gold" style="left:${540+p[0]}px;top:${960+p[1]}px;font-size:170px;transform:translate(-50%,-50%) rotate(${p[2]}deg)">?</div>`).join('')}
  ${C('tired','down',540,1480,440,sweat)}`,
 h2end:ST+`<div class="c" style="left:540px;top:960px;width:1080px;height:1920px;background:rgba(13,27,61,.95)"></div>
  <div class="c dk gold" style="left:540px;top:600px;font-size:170px;text-align:center;line-height:1.02">102 BİNDEN<br>GERİYE<br>NE KALDI?</div>
  <div class="c pn" style="left:540px;top:1000px;font-size:84px;padding:20px 50px 28px">GERİSİ REELS'TE 👆</div>
  ${C('sus','helmet',540,1400,400)}`,
 h3:ST+`<div class="c shade" style="left:540px;top:960px;width:1080px;height:1920px"></div>
  <div class="c pl" style="left:540px;top:250px;font-size:80px;background:#ff3b30;color:#fff">🔴 YENİ VİDEO YAYINDA</div>
  <div class="c pn" style="left:540px;top:760px;width:900px;padding:30px 60px 36px">
    <div style="font-size:74px;margin-bottom:10px">AYLIK MASRAFLARIM</div>
    <div class="rw"><span>🏛️ Vergi</span><b>−20.430</b></div>
    <div class="rw"><span>🧾 Bağ-Kur</span><b>−10.000</b></div>
    <div class="rw"><span>⛽ Benzin</span><b>−8.867</b></div>
    <div class="rw"><span>🔧 Bakım + diğer</span><b>−5.783</b></div>
    <div style="height:8px;background:#0d1b3d;border-radius:4px;margin:16px 0"></div>
    <div class="rw" style="font-size:84px"><span>TOPLAM</span><b>−45.080 TL</b></div></div>
  <div class="c pl" style="left:540px;top:1250px;font-size:80px">👇 İZLEMEK İÇİN DOKUN 👇</div>
  ${C('meh','down',830,1640,330)}`
};
