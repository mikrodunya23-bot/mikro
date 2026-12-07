/* =================== DİKEY (1080×1920) SAHNELER =================== */
function sectionCard(a,b,title,emoji){
  scene(a,b,`<div class="c tag" style="left:540px;top:860px;font-size:110px;padding:20px 50px 34px;text-align:center;line-height:1.1">${emoji?`<span class="emo">${emoji}</span><br>`:''}${title}</div>`,
  (lt,d,el)=>{const x=$(el,'.c');const p=eo(lin(lt,0,.4));tf(x,1,-1200*(1-p)+(lt>d-.35?1400*eio(lin(lt,d-.35,d)):0),0,-3);});
}

/* ---------- 0. KANCA ---------- */
scene(-4.020,0,`<div class="c" style="left:540px;top:960px;width:1080px;height:1920px;background:#000"></div>
  <div class="c spot" style="left:540px;top:960px;width:1080px;height:1920px"></div>
  <div class="c tag a1" style="left:540px;top:470px;font-size:90px">AYDA</div>
  <div class="c ol green a2" style="left:540px;top:690px;font-size:200px">100.000 TL</div>
  <div class="c ols a3" style="left:540px;top:900px;font-size:120px;letter-spacing:4px">KAZANIYORUM!</div>
  <div class="c ols b1" style="left:540px;top:520px;font-size:120px">AMA CEBİME…</div>
  <div class="c ol red b2" style="left:540px;top:820px;font-size:230px;text-align:center;line-height:1">NE<br>KALIYOR?!</div>
  ${[[-400,-560,-15],[400,-520,12],[-410,330,10],[410,330,-12]].map((p,i)=>`<div class="c ol red qq" style="left:${540+p[0]}px;top:${860+p[1]}px;font-size:170px">?</div>`).join('')}
  <div class="c hk" style="left:540px;top:1250px;width:300px;height:358px"></div>`,
 (lt,d,el,t)=>{const T=t+4.020;
  const red=T>=2.28;
  $(el,'.spot').style.background=`radial-gradient(ellipse 560px 800px at 50% ${red?46:42}%, ${red?'rgba(160,20,20,.55)':'rgba(255,200,60,.35)'}, transparent 70%)`;
  const A=[$(el,'.a1'),$(el,'.a2'),$(el,'.a3')];
  A.forEach(e=>e.style.display=(red&&T>2.55)?'none':'block');
  pop(A[0],T,.1,.3,0,0,-3);pop(A[1],T,.64,.35);pop(A[2],T,1.46,.35);
  if(red&&T<=2.55){const p=eio(lin(T,2.28,2.55));A.forEach(e=>{e.style.opacity=1-p;});}
  const b1=$(el,'.b1'),b2=$(el,'.b2');b1.style.display=T>=2.3?'block':'none';b2.style.display=T>=3.28?'block':'none';
  if(T>=2.3)pop(b1,T,2.3,.35);if(T>=3.28)pop(b2,T,3.28,.3,0,0,Math.sin(T*25)*3);
  $$(el,'.qq').forEach((q,i)=>{q.style.display=T>=3.4?'block':'none';if(T>=3.4)pop(q,T,3.4+i*.08,.3,0,Math.sin(T*6+i)*10);});
  const hk=$(el,'.hk');const e=red?'shock':'star';const ps=red?'helmet':'up';if(hk.dataset.e!==e){hk.innerHTML=courier(e,ps,red?sweat:'');hk.dataset.e=e;}
  pop(hk,T,.3,.4,0,-Math.abs(Math.sin(T*5))*(red?0:18));
 },{nf:true,nfo:true});

/* ---------- 1. GİRİŞ ---------- */
const NOTES=30;
scene(0,5.75,`<div class="c tag gt" style="left:540px;top:330px;font-size:64px">GEÇEN AY HAKEDİŞİM</div>
  <div class="c ol green big1" style="left:540px;top:560px;font-size:190px">102.000 TL</div>
  <div class="c slash" style="left:540px;top:560px;width:0;height:30px;background:#ff3b30;border:7px solid #fff;border-radius:16px"></div>
  <div class="c ol red big2" style="left:540px;top:780px;font-size:210px">57.000 TL</div>
  <div class="c stamp" style="left:540px;top:1000px;font-size:76px;color:#ff3b30;border:10px solid #ff3b30;border-radius:18px;padding:0 28px 6px;background:rgba(255,255,255,.9)">CEBİME KALAN</div>
  <svg class="c sp" style="left:540px;top:560px;width:1000px;height:420px" viewBox="-500 -210 1000 420">${Array.from({length:12},(_,i)=>`<g class="spk"><path d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7Z" fill="#ffe680"/></g>`).join('')}</svg>
  <div class="c ku" style="left:540px;top:1290px;width:400px;height:477px"></div>
  <svg class="c notes" style="left:540px;top:960px;width:1080px;height:1920px" viewBox="0 0 1080 1920">${Array.from({length:NOTES},(_,i)=>`<use href="#note" class="n"/>`).join('')}</svg>`,
 (lt,d,el,t)=>{
  pop($(el,'.gt'),lt,.0,.35,0,0,-3);if(t>=3.35)$(el,'.gt').style.opacity=1-lin(t,3.35,3.6);
  const b1=$(el,'.big1');
  if(t<3.35){pop(b1,lt,.08,.4);} else {const p=eo(lin(t,3.35,3.8));tf(b1,1-.3*p,0,-150*p,0,1-.35*p);}
  const sl=$(el,'.slash');sl.style.width=(880*eo(lin(t,3.4,3.7)))+'px';tf(sl,1-.3*eo(lin(t,3.35,3.8)),0,-150*eo(lin(t,3.35,3.8)),-8);
  const b2=$(el,'.big2');b2.style.display=t>=3.35?'block':'none';if(t>=3.35)pop(b2,t-3.35,0,.35,0,0,Math.sin(t*20)*(t<4?3:0));
  const st=$(el,'.stamp');st.style.display=t>=4.1?'block':'none';if(t>=4.1){const p=lin(t,4.1,4.3);tf(st,3-2*eo(p),0,0,-12,p);}
  $$(el,'.spk').forEach((g,i)=>{const x=(rnd(i+20)-.5)*940,y=(rnd(i+40)-.5)*360,ph=rnd(i+60)*6;const s=Math.max(0,Math.sin(t*5+ph))*(t<3.0?1:0)*(lt>.3?1:0);g.setAttribute('transform',`translate(${x} ${y}) scale(${s}) rotate(${t*90})`);});
  const ku=$(el,'.ku');const e=t<3.0?'star':(t<3.35?'happy':'shock');const ps=t<3.0?'up':'helmet';
  if(ku.dataset.e!==e){ku.innerHTML=courier(e,ps,e==='shock'?sweat:'');ku.dataset.e=e;}
  if(t<3.0){const p=lin(lt,.15,.6);tf(ku,p>0?back(p):.001,0,-Math.abs(Math.sin(t*6))*40,0,p>0?1:0);}
  else if(t<3.35){tf(ku,1,0,0,0,1);} else {tf(ku,1+.06*Math.sin(t*12)*Math.exp(-(t-3.35)*2),Math.sin(t*60)*Math.max(0,4-(t-3.35)*4),0);}
  $$(el,'.n').forEach((n,i)=>{let x,y,r,s=1.2+rnd(i+7);
    const sp=600+rnd(i+9)*450;
    if(t<3.35){const T=Math.min(t,3.0);x=rnd(i)*1080+Math.sin(T*2+i)*40;y=-150-rnd(i+3)*1500+T*sp;r=T*(60+rnd(i+5)*90)*(i%2?1:-1);}
    else {const T=3.0;const x0=rnd(i)*1080+Math.sin(T*2+i)*40,y0=-150-rnd(i+3)*1500+T*sp;const k=t-3.35;
      x=x0+(rnd(i+11)-.4)*700*k;y=y0-(900+rnd(i+13)*700)*k*k*.8-400*k;r=(i%2?1:-1)*(200*k)+T*60;}
    n.setAttribute('href',t>=3.35?'#wnote':'#note');n.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);});
 },{nf:true});
scene(5.75,8.0,`<div class="c ol gold q" style="left:540px;top:430px;font-size:200px">45.000 TL</div>
  <div class="c ol red q2" style="left:540px;top:630px;font-size:120px">NEREYE GİTTİ?</div>
  ${['🏛️','⛽','🧾','🔧','📱'].map(e=>`<div class="c orb" style="left:540px;top:900px;text-align:center"><div class="emo" style="font-size:140px;filter:blur(7px)">${e}</div><div class="ols red" style="font-size:84px;margin-top:-76px">?</div></div>`).join('')}
  ${C('sus','helmet',540,1250,400)}`,
 (lt,d,el,t)=>{pop($(el,'.q'),lt,0,.3);pop($(el,'.q2'),lt,.25,.35,0,0,Math.sin(t*14)*3);
  $$(el,'.orb').forEach((o,i)=>{const a=t*1.6+i*2*Math.PI/5;const p=lin(lt,.3+i*.1,.6+i*.1);tf(o,p>0?back(p):.001,Math.cos(a)*370,Math.sin(a)*110,0,p>0?1:0);});
  slide($(el,'.kur'),lt,.2,0,400);});
scene(8.0,11.0,`<div class="c rec" style="left:540px;top:250px;width:760px;transform-origin:50% 0"><div class="card inter" style="font-size:44px;line-height:1.6;border-radius:10px;padding:30px 50px;overflow:hidden;height:100%;background:repeating-linear-gradient(#fff 0 64px,#f3f5fa 64px 128px)">
  <div style="font-family:Anton;font-size:62px">🧾 HAKEDİŞ · EKİM</div>Sabit ......... 46.982<br>Paket başı ... 27.383<br>Prim ......... 27.840<br>KDV .......... 20.430<br>Vergi ........ <b style="color:#e0362c">?</b><br>Bağ-Kur ...... <b style="color:#e0362c">?</b><br>Benzin ....... <b style="color:#e0362c">?</b><br>Bakım ........ <b style="color:#e0362c">?</b><br>Telefon ...... <b style="color:#e0362c">?</b></div></div>
  ${C('happy','down',830,1290,360)}
  <div class="c tag tt" style="left:390px;top:1270px;font-size:62px">TEK TEK<br>AÇIYORUM 👇</div>`,
 (lt,d,el,t)=>{slide($(el,'.kur'),lt,0,300,0,.3);const r=$(el,'.rec');const p=eo(lin(lt,.25,1.1));r.style.height=(70+800*p)+'px';r.style.transform=`translate(-50%,0) rotate(${(1-p)*-4}deg)`;pop($(el,'.tt'),lt,1.1,.35,0,Math.sin(t*6)*6);});

/* ---------- 3. MASRAFLAR ---------- */
scene(112.4,116.6,`<div class="c" style="left:540px;top:960px;width:1080px;height:1920px;background:#000" id="dk"></div><div class="c calc" style="left:540px;top:860px;font-size:440px;filter:brightness(.25)"><span class="emo">🧮</span></div><div class="c ol red t" style="left:540px;top:860px;font-size:150px;text-align:center;line-height:1.05">VE ŞİMDİ…<br>MASRAFLAR!</div>`,
 (lt,d,el)=>{$(el,'#dk').style.opacity=.75*lin(lt,0,.5);const c=$(el,'.calc');tf(c,1+.05*Math.sin(lt*8),0,0,0,lin(lt,.3,1.2));pop($(el,'.t'),lt,.4,.5,0,0,Math.sin(lt*30)*(lt>.8?1.5:0));});
const EXP=[['🏛️','Gelir vergisi (%20)',20430,121.5],['🧾','Bağ-Kur',10000,126.4],['⛽','Yakıt',8867,130.6],['🔧','Bakım',1500,134.0],['🧑‍💼','Muhasebe',1200,139.1],['📱','Telefon',1000,141.3],['🛡️','Sigorta+lastik+ekipman',2083,155.0]];
scene(116.6,157.5,`<div class="c calcw" style="left:330px;top:560px;width:416px;height:576px"><div class="calc" style="position:absolute;left:0;top:0;width:520px;height:720px;transform:scale(.8);transform-origin:0 0;background:#2a3346;border:10px solid #fff;border-radius:40px;box-shadow:0 18px 0 rgba(0,0,0,.35)">
   <div class="disp" style="position:absolute;left:30px;right:30px;top:30px;height:150px;background:#c9f7c4;border-radius:16px;color:#0d1b3d;font-size:100px;text-align:right;padding:16px 26px">0</div>
   ${Array.from({length:12},(_,i)=>`<div class="key" style="position:absolute;left:${30+(i%3)*155}px;top:${210+Math.floor(i/3)*120}px;width:140px;height:105px;border-radius:18px;background:${i%3==2?'#ff9f1c':'#465172'};font-size:56px;font-family:Inter;font-weight:900;display:flex;align-items:center;justify-content:center">${['7','8','−','4','5','×','1','2','÷','0',',','='][i]}</div>`).join('')}
  </div></div>
  <div class="list ex" style="left:50px;top:880px;width:980px">${EXP.map((e,i)=>`<div class="er" style="justify-content:space-between;background:rgba(255,255,255,.1);border-radius:16px;padding:4px 22px"><span><span class="emo">${e[0]}</span> ${e[1]}</span><span class="red ols">−${fmt(e[2])}</span></div>`).join('')}</div>
  <div class="c card yr inter" style="left:540px;top:600px;font-size:36px;padding:20px 34px;text-align:center;line-height:1.5">🛡️ Sigorta 9.000<br>🛞 Lastik 6.000<br>🧥 Ekipman 10.000<br><b style="font-size:54px">25.000 ÷ 12 = 2.083 TL/ay</b></div>
  <div class="c emo pump" style="left:800px;top:640px;font-size:190px">⛽</div>`,
 (lt,d,el,t)=>{
  pop($(el,'.calcw'),lt,0,.5);
  const rows=$$(el,'.er');let cur=null;
  EXP.forEach((e,i)=>{const r=rows[i];const at=e[3]-.6;const p=eo(lin(t,at,at+.4));r.style.opacity=p;r.style.transform=`translateX(${(1-p)*200}px)`;if(t>=at-1.6)cur=e;});
  const disp=$(el,'.disp');disp.textContent=cur?('−'+fmt(cur[2])):'0';
  if(t>=119.6&&t<121.5)disp.textContent='%20';
  $$(el,'.key').forEach((k,i)=>{const hit=EXP.some(e=>t>e[3]-.9&&t<e[3]-.75&&(i==2||i==11)) || (t%0.5<.08&&i==((Math.floor(t*2))%12)&&t>118&&t<156);k.style.filter=hit?'brightness(1.8)':'none';});
  const yr=$(el,'.yr');yr.style.display=(t>=149.1&&t<157.5)?'block':'none';if(t>=149.1)pop(yr,t-149.1,0);
  const pump=$(el,'.pump');pump.style.display=(t>=128.4&&t<133.8)?'block':'none';if(t>=128.4)pop(pump,t-128.4,0,.4,0,0,Math.sin(t*8)*8);
 });
scene(157.5,163.3,`<div class="c kb" style="left:540px;top:1000px;width:900px;height:700px">
   <div class="c" style="left:450px;top:260px;width:620px;height:430px;background:#ffb627;border:8px solid #fff;border-radius:30px;font-size:84px;color:#0d1b3d;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;box-shadow:0 16px 0 rgba(0,0,0,.35)"><div>VERGİ</div><div>BAĞ-KUR</div><div>BENZİN</div></div>
   <div class="c" style="left:330px;top:520px;width:360px;height:220px">${scooter}</div>
   <div class="c" style="left:600px;top:520px;width:300px;height:358px">${courier('tired','down',sweat)}</div></div>
  <div class="c ol t" style="left:540px;top:420px;font-size:120px;text-align:center;line-height:1.05">MASRAFLAR DA<br>SIRTIMIZDA!</div>`,
 (lt,d,el)=>{const k=$(el,'.kb');tf(k,1,-60+lt*20,Math.sin(lt*7)*10,Math.sin(lt*3)*4);pop($(el,'.t'),lt,.2);});

/* ---------- 4. CEBE KALAN ---------- */
scene(163.3,165.9,`<div class="c card red tg" style="left:540px;top:860px;font-size:120px;padding:30px 60px 44px;text-align:center;line-height:1.1">TOPLAM GİDER<br><span style="font-size:190px">45.080 TL</span></div>`,(lt,d,el)=>{pop($(el,'.tg'),lt,0,.3,0,Math.sin(lt*40)*Math.max(0,1-lt*3)*10);});
scene(165.9,170.75,`<div class="c" style="left:540px;top:960px;width:1080px;height:1920px;background:#000"></div><div class="c ols t" style="left:540px;top:860px;font-size:120px">GERİYE KALAN…</div><div class="c emo hb" style="left:540px;top:1080px;font-size:130px">❤️</div>`,
 (lt,d,el)=>{const t1=$(el,'.t');t1.style.opacity=lt<2.4?1:Math.max(0,1-(lt-2.4)*2);const b=$(el,'.hb');const beat=lt%0.9;const s=1+(beat<.12?.25:beat<.24?0:beat<.36?.15:0);tf(b,s,0,0,0,lt>2.2?.8:0);});
scene(170.75,172.2,`<div class="c" style="left:540px;top:960px;width:1080px;height:1920px;background:radial-gradient(circle,#3a2a00,#000 70%)"></div><svg class="c rays" style="left:540px;top:860px;width:2600px;height:2600px" viewBox="-100 -100 200 200">${Array.from({length:18},(_,i)=>`<path d="M0 0 L${(Math.cos(i*Math.PI/9)*140).toFixed(1)} ${(Math.sin(i*Math.PI/9)*140).toFixed(1)} L${(Math.cos(i*Math.PI/9+.12)*140).toFixed(1)} ${(Math.sin(i*Math.PI/9+.12)*140).toFixed(1)}Z" fill="rgba(255,204,0,.18)"/>`).join('')}</svg><div class="c ols v0" style="left:540px;top:640px;font-size:90px">CEBİME KALAN</div><div class="c ol gold v" style="left:540px;top:860px;font-size:210px">57.068 TL</div>`,
 (lt,d,el,t)=>{$(el,'.rays').style.transform=`translate(-50%,-50%) rotate(${t*12}deg)`;pop($(el,'.v'),lt,0,.5);pop($(el,'.v0'),lt,.3,.4);},{nf:true});
scene(172.2,195.0,`<div class="c" style="left:540px;top:960px;width:1080px;height:1920px;background:#000" id="bk"></div>
  <div class="c ol gold v" style="left:540px;top:340px;font-size:150px">57.068 TL</div>
  <div class="c card k1" style="left:540px;top:700px;text-align:center;font-size:66px;width:760px">SAATTE<br><span style="font-size:170px;color:#1aa64a">~179 TL</span></div>
  <div class="c card k2" style="left:540px;top:1120px;text-align:center;font-size:66px;width:760px">PAKET BAŞI<br><span style="font-size:170px;color:#1aa64a">57 TL</span></div>
  <svg class="c sc" style="left:540px;top:1000px;width:1060px;height:565px" viewBox="0 0 1500 800">
    <g class="beam"><rect x="150" y="190" width="1200" height="24" rx="12" fill="#fff"/>
     <line x1="300" y1="202" x2="300" y2="380" stroke="#fff" stroke-width="6"/><line x1="1200" y1="202" x2="1200" y2="380" stroke="#fff" stroke-width="6"/>
     <g class="pl"><rect x="80" y="380" width="440" height="230" rx="30" fill="#fff"/><text x="300" y="450" text-anchor="middle" font-family="Anton" font-size="48" fill="#0d1b3d">ASGARİ ÜCRET</text><text x="300" y="530" text-anchor="middle" font-family="Anton" font-size="74" fill="#1aa64a">~28.000 TL</text><text x="300" y="590" text-anchor="middle" font-family="Anton" font-size="44" fill="#0d1b3d">225 SAAT</text></g>
     <g class="pr"><rect x="980" y="380" width="440" height="310" rx="30" fill="#fff"/><text x="1200" y="450" text-anchor="middle" font-family="Anton" font-size="48" fill="#0d1b3d">KURYE</text><text x="1200" y="530" text-anchor="middle" font-family="Anton" font-size="74" fill="#1aa64a">57.000 TL</text><text x="1200" y="590" text-anchor="middle" font-family="Anton" font-size="44" fill="#0d1b3d">318 SAAT</text><text x="1200" y="650" text-anchor="middle" font-family="Anton" font-size="40" fill="#e0362c">+ MOTOR + RİSK</text></g></g>
    <path d="M750 210 L690 760 H810 Z" fill="#ffcc00" stroke="#fff" stroke-width="6"/></svg>
  <div class="c ols tw" style="left:540px;top:460px;font-size:120px;text-align:center;line-height:1.1">ASGARİ ÜCRETİN<br><span class="gold" style="font-size:170px">2 KATI…</span><br>AMA</div>
  <div class="c sm" style="left:540px;top:800px;width:680px;height:418px">${scooter}</div>
  <div class="c emo smoke" style="left:330px;top:600px;font-size:190px">💨</div>
  <div class="c card fb" style="left:540px;top:1230px;font-size:66px;text-align:center">🔧 TAMİR FATURASI<br><span style="font-size:160px;color:#e0362c">? TL</span></div>
  <div class="c ol red ar" style="left:540px;top:400px;font-size:130px;text-align:center;line-height:1.05">BEKLENMEDİK<br>ARIZA?</div>`,
 (lt,d,el,t)=>{
  $(el,'#bk').style.opacity=1-lin(lt,0,.8);
  const v=$(el,'.v'),k1=$(el,'.k1'),k2=$(el,'.k2'),sc=$(el,'.sc'),tw=$(el,'.tw'),sm=$(el,'.sm'),smk=$(el,'.smoke'),fb=$(el,'.fb'),ar=$(el,'.ar');
  v.style.display=t<178.6?'block':'none';
  [k1,k2].forEach((k,i)=>{k.style.display=t<178.6?'block':'none';pop(k,lt,.1+i*4.1);});
  const s2=t>=178.6&&t<187.5;sc.style.display=tw.style.display=s2?'block':'none';
  if(s2){pop(tw,t-178.6,0);pop(sc,t-178.6,.2);$(el,'.beam').setAttribute('transform',`rotate(${Math.sin(t*1.6)*4} 750 202)`);$(el,'.pl').setAttribute('transform',`rotate(${-Math.sin(t*1.6)*4} 300 202)`);$(el,'.pr').setAttribute('transform',`rotate(${-Math.sin(t*1.6)*4} 1200 202)`);}
  const s3=t>=187.5;sm.style.display=smk.style.display=fb.style.display=ar.style.display=s3?'block':'none';
  if(s3){const l=t-187.5;pop(ar,l,0);tf(sm,1,Math.sin(l*40)*4,0);pop(smk,l,.3,.5,Math.sin(l*2)*30,-l*20);pop(fb,l,2.4);}
 },{nf:true});

/* ---------- 5. MÜŞTERİ HALLERİ ---------- */
sectionCard(195.0,199.1,'MÜŞTERİ HALLERİ','😂');
scene(199.1,207.8,`<svg class="c rays" style="left:540px;top:800px;width:2200px;height:2200px" viewBox="-100 -100 200 200">${Array.from({length:16},(_,i)=>`<path d="M0 0 L${(Math.cos(i*Math.PI/8)*140).toFixed(1)} ${(Math.sin(i*Math.PI/8)*140).toFixed(1)} L${(Math.cos(i*Math.PI/8+.15)*140).toFixed(1)} ${(Math.sin(i*Math.PI/8+.15)*140).toFixed(1)}Z" fill="rgba(255,230,120,.16)"/>`).join('')}</svg>
  <div class="c sticker stk" style="left:540px;top:250px">🏆 EFSANE MÜŞTERİ</div>
  <div class="c" style="left:540px;top:390px;font-size:60px;background:#0d1b3d;border:5px solid #fff;border-radius:12px;padding:4px 24px">ASANSÖR ⬆</div>
  <div class="c" style="left:540px;top:780px;width:500px;height:640px;background:#9aa4b8;border:10px solid #fff;border-radius:16px;overflow:hidden">
    <div style="position:absolute;left:115px;top:320px;width:250px;height:290px">${bagSVG}</div>
    <div class="dl" style="position:absolute;top:0;bottom:0;left:0;width:50%;background:linear-gradient(90deg,#c7cfdd,#e5e9f1);border-right:4px solid #8a93a6"></div>
    <div class="dr" style="position:absolute;top:0;bottom:0;right:0;width:50%;background:linear-gradient(270deg,#c7cfdd,#e5e9f1);border-left:4px solid #8a93a6"></div></div>
  ${C('happy','up',540,1290,360)}`,
 (lt,d,el,t)=>{$(el,'.rays').style.transform=`translate(-50%,-50%) rotate(${t*10}deg)`;const p=eio(lin(lt,1.0,2.4));$(el,'.dl').style.transform=`translateX(${-100+100*p}%)`;$(el,'.dr').style.transform=`translateX(${100-100*p}%)`;pop($(el,'.stk'),lt,0,.4,0,0,-3);const k=$(el,'.kur');tf(k,1,0,-Math.abs(Math.sin(lt*5))*30);});
scene(207.8,214.3,`<div class="c sticker stk" style="left:540px;top:250px">🏠 ADRES TARİFİ: EV</div>
  <div class="c phone ph" style="left:470px;top:820px"><div class="scr inter" style="padding:60px 34px;font-size:40px">
   <div style="font-family:Anton;font-size:56px;margin-bottom:30px">SİPARİŞ DETAYI</div>
   <div style="color:#7a8399">Adres</div><div style="margin-bottom:24px">Lale Sk. No: ?</div>
   <div style="color:#7a8399">Adres tarifi</div><div class="ev" style="font-size:120px;font-family:Anton;background:#fff3b0;border-radius:16px;padding:10px 24px;display:inline-block">ev</div></div></div>
  ${C('sus','down',880,1260,360)}
  <div class="grid" style="position:absolute;inset:0">${Array.from({length:20},(_,i)=>`<div class="c emo hs" style="left:${165+(i%4)*250}px;top:${560+Math.floor(i/4)*190}px;font-size:150px">🏠</div>`).join('')}</div>
  <div class="c ol gold hv" style="left:540px;top:350px;font-size:140px">AMA HANGİ EV?</div>`,
 (lt,d,el,t)=>{const a=t<213.4;$(el,'.ph').style.display=$(el,'.kur').style.display=$(el,'.stk').style.display=a?'block':'none';pop($(el,'.ph'),lt,0);pop($(el,'.stk'),lt,.3,.4,0,0,-3);pop($(el,'.ev'),lt,1.2);bob($(el,'.kur'),lt,5);
  $(el,'.grid').style.display=$(el,'.hv').style.display=a?'none':'block';if(!a){const l=t-213.4;pop($(el,'.hv'),l,0);$$(el,'.hs').forEach((h,i)=>pop(h,l,i*.02,.25));}});
scene(214.3,229.0,`<div class="c sticker stk" style="left:540px;top:250px">📞 BENİ ARA</div>
  <div class="c phone ph" style="left:440px;top:830px"><div class="scr inter" style="padding:70px 34px;font-size:40px;text-align:center">
   <div class="note" style="background:#fff3b0;border-radius:18px;padding:24px;text-align:left;font-size:44px"><b>Sipariş notu:</b><br>"Gelince beni ara."</div>
   <div class="call" style="margin-top:60px"><div class="emo" style="font-size:180px">📞</div><div class="ct" style="font-family:Anton;font-size:64px">ARANIYOR…</div></div>
   <div class="msg" style="margin-top:40px;background:#2a7de1;color:#fff;border-radius:30px 30px 30px 6px;padding:24px;font-size:60px;font-family:Anton;text-align:left">Neredesiniz? 🙄</div></div></div>
  <svg class="c web" style="left:880px;top:1150px;width:440px;height:440px" viewBox="0 0 200 200"><g stroke="#fff" stroke-width="2" fill="none" opacity=".8">${Array.from({length:8},(_,i)=>`<line x1="100" y1="100" x2="${100+Math.cos(i*Math.PI/4)*100}" y2="${100+Math.sin(i*Math.PI/4)*100}"/>`).join('')}${[25,50,75,100].map(r=>`<polygon points="${Array.from({length:8},(_,i)=>`${(100+Math.cos(i*Math.PI/4)*r).toFixed(1)},${(100+Math.sin(i*Math.PI/4)*r).toFixed(1)}`).join(' ')}"/>`).join('')}</g></svg>
  <div class="c kq" style="left:880px;top:1270px;width:300px;height:358px"></div>
  <div class="c ols clockt" style="left:900px;top:420px;font-size:70px">⏱ 0 DK</div>`,
 (lt,d,el,t)=>{pop($(el,'.ph'),lt,0);pop($(el,'.stk'),lt,.3,.4,0,0,-3);
  const ringing=t>=217.7&&t<224.8; const call=$(el,'.call');call.style.display=t>=217.7?'block':'none';
  $(el,'.ph').style.transform=`translate(-50%,-50%) rotate(${ringing? Math.sin(t*50)*2:0}deg)`;
  const msg=$(el,'.msg');msg.style.display=t>=224.8?'block':'none';if(t>=224.8)pop(msg,t-224.8,0);
  const kq=$(el,'.kq');const e=t<220.5?'happy':'tired';if(kq.dataset.e!==e){kq.innerHTML=courier(e,'down',e==='tired'?sweat:'');kq.dataset.e=e;}bob(kq,lt,4);
  const web=$(el,'.web');web.style.opacity=lin(t,221,223.5)*.9;
  const ck=$(el,'.clockt');ck.style.display=t>=217.7?'block':'none';ck.textContent='⏱ '+Math.floor(lin(t,217.7,224.8)*15)+' DK';
 });
scene(229.0,236.7,`<div class="c sticker stk" style="left:540px;top:250px">📍 KONUM SÜRPRİZİ</div>
  <div class="c map" style="left:540px;top:820px;width:900px;height:900px;background:#e7efe2;border:10px solid #fff;border-radius:30px;overflow:hidden;box-shadow:0 16px 0 rgba(0,0,0,.35)">
   ${[0,1,2].map(i=>`<div style="position:absolute;left:0;right:0;top:${190+i*260}px;height:46px;background:#fff"></div>`).join('')}${[0,1,2].map(i=>`<div style="position:absolute;top:0;bottom:0;left:${130+i*280}px;width:46px;background:#fff"></div>`).join('')}
   <div style="position:absolute;left:470px;top:500px;width:400px;height:370px;background:#9ed58a;border-radius:20px"></div>
   <div class="emo" style="position:absolute;left:580px;top:560px;font-size:190px">🌳</div>
   <div class="emo" style="position:absolute;left:200px;top:40px;font-size:110px">🏢</div></div>
  <div class="c emo pin" style="left:0;top:0;font-size:150px">📍</div>
  <div class="c ol gold q" style="left:540px;top:1390px;font-size:96px">AĞACA MI TESLİM EDEYİM?</div>`,
 (lt,d,el,t)=>{pop($(el,'.map'),lt,0);pop($(el,'.stk'),lt,.2,.4,0,0,-3);const pin=$(el,'.pin');
  const P=[[340,470],[790,470],[730,940]];const j1=lin(t,230.3,230.9),j2=lin(t,231.3,232.1);
  const x=P[0][0]+(P[1][0]-P[0][0])*eio(j1)+(P[2][0]-P[1][0])*eio(j2);const y=P[0][1]+(P[1][1]-P[0][1])*eio(j1)+(P[2][1]-P[1][1])*eio(j2)-Math.sin(j1*Math.PI)*160-Math.sin(j2*Math.PI)*200;
  pin.style.left=x+'px';pin.style.top=y+'px';pop(pin,lt,.4);
  const q=$(el,'.q');q.style.display=t>=233.9?'block':'none';if(t>=233.9)pop(q,t-233.9,0);});
scene(236.7,243.4,`<div class="c sticker stk" style="left:540px;top:250px">🏋️ ASANSÖRSÜZ 5. KAT</div>
  <div class="c ols kat" style="left:540px;top:560px;font-size:100px;text-align:center;line-height:1">KAT<br><span class="kn" style="font-size:340px;color:#ffcc00">1</span></div>
  <div class="c ol gold gym" style="left:540px;top:560px;font-size:130px;text-align:center;line-height:1.05">SPOR<br>SALONUNA<br>GEREK YOK!</div>
  <div class="c kc" style="left:540px;top:1110px;width:440px;height:525px"></div>
  <svg class="c bl" style="left:220px;top:1260px;width:180px;height:216px" viewBox="-60 -110 120 220"><use href="#bottle"/></svg>
  <svg class="c br" style="left:860px;top:1260px;width:180px;height:216px" viewBox="-60 -110 120 220"><use href="#bottle"/></svg>`,
 (lt,d,el,t)=>{pop($(el,'.stk'),lt,0,.4,0,0,-3);const f=1+Math.floor(lin(t,237.4,240.2)*4.999);$(el,'.kn').textContent=f;
  const kc=$(el,'.kc');const e=t<240.3?'tired':'star';if(kc.dataset.e!==e){kc.innerHTML=courier(e,e==='star'?'up':'down',e==='tired'?sweat:'');kc.dataset.e=e;}
  const step=t<240.3?Math.abs(Math.sin(lt*5))*-30:0;tf(kc,t<240.3?1:1+.06*Math.sin(t*10),0,step);
  $$(el,'.bl,.br').forEach(b=>{b.style.display=t<240.3?'block':'none';tf(b,1,0,step);});
  const kat=$(el,'.kat');kat.style.display=t<240.3?'block':'none';if(t<240.3)pop(kat,lt,.1);
  const g=$(el,'.gym');g.style.display=t>=240.3?'block':'none';if(t>=240.3)pop(g,t-240.3,0);});
window.DURATION=300.9;
