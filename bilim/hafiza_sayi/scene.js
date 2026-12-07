// Silent digit-span memory test (1080x1920, NO audio at all — music/voiceover/sfx intentionally omitted).
// Round 1: 4 digits · Round 2: 6 digits · Round 3: 9 digits. Ends on Miller's "Magic Number Seven" (1956).
(function () {
  const CY = 960, W2 = 1080, H2 = 1920;
  const CARD = '#151B36', BORDER = '#2A3560', CYAN = '#4FE3FF', YEL = '#FFE45C', INK = '#0B1020';
  const lbl = (x, y, fs, fill, text, extra = '') => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" ${extra}>${text}</text>`;

  // ---- local full-bleed helpers sized for THIS portrait canvas (core.js's flash/wipe are hardcoded landscape) ----
  function fadeInV(d = .4) { add(`<rect id="fiv" width="${W2}" height="${H2}" fill="${INK}"/>`, overlay); tl.to('#fiv', {opacity: 0, duration: d}, 0); }
  function fadeOutV(t0, d = .4) { add(`<rect id="fov" width="${W2}" height="${H2}" fill="${INK}" opacity="0"/>`, overlay); tl.to('#fov', {opacity: 1, duration: d}, t0); }
  function flashV(t, color = '#fff', op = .5, d = .2) { const id = 'flv' + Math.round(t * 1000); add(`<rect id="${id}" width="${W2}" height="${H2}" fill="${color}" opacity="0"/>`, overlay); tl.set('#' + id, {opacity: op}, t); tl.to('#' + id, {opacity: 0, duration: d}, t + .01); }

  // ---- background ----
  add(`<rect width="${W2}" height="${H2}" fill="${INK}"/>${rays(540, 620, 18, '#182049', .55)}<circle cx="540" cy="620" r="560" fill="#1B2550" opacity=".6"/>`);
  for (let i = 0; i < 26; i++) add(`<circle cx="${(R() * W2).toFixed(0)}" cy="${(R() * H2).toFixed(0)}" r="${(2 + R() * 3).toFixed(1)}" fill="${CYAN}" opacity=".18"/>`);

  // ============================================================= TITLE
  const tTitleIn = .3, tTitleOut = 2.15;
  add(`<g id="title" opacity="0">
    <text class="lbl" x="540" y="700" text-anchor="middle" font-size="140">🧠</text>
    ${lbl(540, 840, 86, '#FFFFFF', 'HAFIZA TESTİ')}
    ${lbl(540, 920, 44, CYAN, 'Kaç haneyi hatırlayabiliyorsun?')}
    <rect x="200" y="990" width="680" height="110" rx="55" fill="${YEL}"/>
    ${lbl(540, 1062, 46, INK, 'SESSİZ İZLE · DİKKAT ET')}
  </g>`);
  pop('#title', tTitleIn, 540, 860, .5, .4);
  tl.to('#title', {opacity: 0, duration: .2}, tTitleOut);

  // ============================================================= shared: countdown "3 2 1" + recall ring
  add(`<text id="cdNum" class="lbl" x="540" y="${CY + 60}" text-anchor="middle" font-size="260" fill="${YEL}" opacity="0">3</text>`);
  add(`<g id="ring" opacity="0">
    <circle cx="540" cy="${CY}" r="220" fill="none" stroke="${BORDER}" stroke-width="22"/>
    <circle id="ringSweep" cx="540" cy="${CY}" r="220" fill="none" stroke="${CYAN}" stroke-width="22" stroke-linecap="round"
      pathLength="100" stroke-dasharray="100" stroke-dashoffset="0" transform="rotate(-90 540 ${CY})"/>
    <text class="lbl" x="540" y="${CY + 30}" text-anchor="middle" font-size="110" fill="#FFFFFF">🤔</text>
  </g>
  <text id="recallTxt" class="lbl" x="540" y="${CY + 330}" text-anchor="middle" font-size="52" fill="#FFFFFF" opacity="0">ŞİMDİ HATIRLA!</text>
  <text id="pauseHint" class="txt" x="540" y="${CY + 400}" text-anchor="middle" font-size="34" fill="${CYAN}" opacity="0">(istersen videoyu durdur ⏸)</text>`);

  function countdown(t0) {
    const slots = [[t0, '3'], [t0 + .35, '2'], [t0 + .7, '1']];
    slots.forEach(([t, txt], i) => {
      tl.call(() => { document.getElementById('cdNum').textContent = txt; }, [], t - .001);
      tl.fromTo('#cdNum', {opacity: 0, scale: .4}, {opacity: 1, scale: 1, duration: .16, ease: 'back.out(3)', immediateRender: false}, t);
      tl.to('#cdNum', {opacity: 0, duration: .1}, t + .3);
    });
    return t0 + 1.05; // end of countdown
  }
  function recallWindow(t0, dur) {
    show('#ring,#recallTxt,#pauseHint', t0, .15);
    tl.fromTo('#ringSweep', {strokeDashoffset: 0}, {strokeDashoffset: 100, duration: dur, ease: 'none', immediateRender: false}, t0);
    hide('#ring,#recallTxt,#pauseHint', t0 + dur, .15);
  }

  // ============================================================= round builder
  function digitRow(id, digits, boxW, gap, fs, y) {
    const n = digits.length, totalW = n * boxW + (n - 1) * gap, x0 = 540 - totalW / 2;
    let g = `<g id="${id}">`;
    digits.forEach((d, i) => { const x = x0 + i * (boxW + gap); g += `<rect x="${x}" y="${y}" width="${boxW}" height="${boxW * 1.15}" rx="18" fill="${CARD}" stroke="${CYAN}" stroke-width="5"/><text class="lbl mono" x="${x + boxW / 2}" y="${y + boxW * 1.15 * .72}" text-anchor="middle" font-size="${fs}" fill="#FFFFFF">${d}</text>`; });
    return g + `</g>`;
  }
  function qmarkRow(id, n, boxW, gap, y) {
    const totalW = n * boxW + (n - 1) * gap, x0 = 540 - totalW / 2;
    let g = `<g id="${id}">`;
    for (let i = 0; i < n; i++) { const x = x0 + i * (boxW + gap); g += `<rect x="${x}" y="${y}" width="${boxW}" height="${boxW * 1.15}" rx="18" fill="${CARD}" stroke="${BORDER}" stroke-width="5"/><text class="lbl" x="${x + boxW / 2}" y="${y + boxW * 1.15 * .68}" text-anchor="middle" font-size="${boxW * .5}" fill="${BORDER}">?</text>`; }
    return g + `</g>`;
  }
  function badge(id, round, total, label, dotColors) {
    const dots = dotColors.map((c, i) => `<circle cx="${480 + i * 60}" cy="200" r="16" fill="${c}"/>`).join('');
    return `<g id="${id}" opacity="0">
      ${lbl(540, 120, 56, CYAN, `TUR ${round} / ${total}`)}
      ${dots}
      ${lbl(540, 320, 60, '#FFFFFF', label)}
    </g>`;
  }
  function reveal(id, digits, y) {
    return `<g id="${id}" opacity="0">
      ${lbl(540, y, 42, CYAN, 'CEVAP')}
      ${lbl(540, y + 90, 76, YEL, digits.join(' '), 'letter-spacing="14"')}
      ${lbl(540, y + 170, 42, '#FFFFFF', 'Doğru bildin mi? ✅')}
    </g>`;
  }

  const DIGY = CY - 140; // shared vertical position for the digit display across rounds
  // ---- ROUND 1 (4 digits) ----
  const R1 = ['7', '4', '1', '9'];
  add(badge('b1', 1, 3, '4 HANE', ['#39FF6A', BORDER, BORDER]));
  add(digitRow('d1', R1, 160, 22, 92, DIGY));
  add(qmarkRow('q1', 4, 160, 22, DIGY));
  add(reveal('rv1', R1, CY + 420));
  tl.set('#d1,#q1', {opacity: 0}, 0);

  let t = 2.3;
  show('#b1', t, .15);
  let tEndCd = countdown(t + .2);
  const d1Show = tEndCd + .1, d1End = d1Show + 2.6;
  show('#d1', d1Show, .1); tl.fromTo('#d1', {scale: .85}, {scale: 1, duration: .25, ease: 'back.out(2)', immediateRender: false}, d1Show);
  hide('#d1', d1End, .1); show('#q1', d1End, .1);
  recallWindow(d1End + .05, 3.2);
  const r1Reveal = d1End + .05 + 3.2 + .1;
  hide('#q1', r1Reveal, .05);
  pop('#rv1', r1Reveal, 540, CY + 500, .6, .3);
  const r1End = r1Reveal + 1.6;
  hide('#b1,#rv1', r1End, .15);

  // ---- ROUND 2 (6 digits) ----
  const R2 = ['3', '8', '0', '5', '2', '6'];
  add(badge('b2', 2, 3, '6 HANE', ['#39FF6A', '#39FF6A', BORDER]));
  add(digitRow('d2', R2, 128, 16, 72, DIGY));
  add(qmarkRow('q2', 6, 128, 16, DIGY));
  add(reveal('rv2', R2, CY + 420));
  tl.set('#d2,#q2', {opacity: 0}, 0);

  t = r1End + .2;
  show('#b2', t, .15);
  tEndCd = countdown(t + .2);
  const d2Show = tEndCd + .1, d2End = d2Show + 3.4;
  show('#d2', d2Show, .1); tl.fromTo('#d2', {scale: .85}, {scale: 1, duration: .25, ease: 'back.out(2)', immediateRender: false}, d2Show);
  hide('#d2', d2End, .1); show('#q2', d2End, .1);
  recallWindow(d2End + .05, 3.6);
  const r2Reveal = d2End + .05 + 3.6 + .1;
  hide('#q2', r2Reveal, .05);
  pop('#rv2', r2Reveal, 540, CY + 500, .6, .3);
  const r2End = r2Reveal + 1.6;
  hide('#b2,#rv2', r2End, .15);

  // ---- ROUND 3 (9 digits) ----
  const R3 = ['6', '1', '4', '9', '7', '2', '0', '8', '3'];
  add(`<g id="b3" opacity="0">${lbl(540, 120, 56, CYAN, 'TUR 3 / 3')}${['#39FF6A', '#39FF6A', '#39FF6A'].map((c, i) => `<circle cx="${480 + i * 60}" cy="200" r="16" fill="${c}"/>`).join('')}${lbl(540, 300, 58, '#FFFFFF', '9 HANE')}${lbl(540, 360, 34, YEL, 'çoğu kişi burada şaşırır 😅')}</g>`);
  add(digitRow('d3', R3, 100, 12, 56, DIGY));
  add(qmarkRow('q3', 9, 100, 12, DIGY));
  add(reveal('rv3', R3, CY + 420));
  tl.set('#d3,#q3', {opacity: 0}, 0);

  t = r2End + .2;
  show('#b3', t, .15);
  tEndCd = countdown(t + .2);
  const d3Show = tEndCd + .1, d3End = d3Show + 5.0;
  show('#d3', d3Show, .1); tl.fromTo('#d3', {scale: .85}, {scale: 1, duration: .25, ease: 'back.out(2)', immediateRender: false}, d3Show);
  hide('#d3', d3End, .1); show('#q3', d3End, .1);
  recallWindow(d3End + .05, 4.5);
  const r3Reveal = d3End + .05 + 4.5 + .1;
  hide('#q3', r3Reveal, .05);
  pop('#rv3', r3Reveal, 540, CY + 500, .6, .3);
  const r3End = r3Reveal + 1.7;
  hide('#b3,#rv3', r3End, .15);

  // ============================================================= FINAL: the science + CTA
  const fT = r3End + .25;
  add(`<g id="fact" opacity="0">
    ${lbl(540, 560, 72, '#FFFFFF', 'SONUÇ ZAMANI')}
    <rect x="110" y="650" width="860" height="360" rx="34" fill="${CARD}" stroke="${YEL}" stroke-width="6"/>
    ${lbl(540, 740, 46, CYAN, 'Ortalama insan sadece')}
    ${lbl(540, 850, 120, YEL, '7 (±2)')}
    ${lbl(540, 940, 44, '#FFFFFF', 'haneyi ezberleyebilir')}
    <rect x="260" y="965" width="560" height="78" rx="39" fill="${INK}"/>
    ${lbl(540, 1018, 34, CYAN, 'Miller, 1956 · "Sihirli Sayı Yedi"')}
  </g>`);
  pop('#fact', fT, 540, 830, .6, .4);
  const ctaT = fT + 4.3;
  hide('#fact', ctaT, .2);
  add(`<g id="cta" opacity="0">
    ${lbl(540, 760, 58, '#FFFFFF', 'KAÇINCI TURDA')}
    ${lbl(540, 850, 58, '#FFFFFF', 'ŞAŞIRDIN?')}
    ${lbl(540, 960, 56, YEL, 'YORUMLARA YAZ 👇')}
  </g>`);
  pop('#cta', ctaT + .2, 540, 860, .6, .35);
  const teaseT = ctaT + 3.0;
  hide('#cta', teaseT, .2);
  add(`<g id="tease" opacity="0">
    <rect x="90" y="760" width="900" height="260" rx="34" fill="${CARD}" stroke="${CYAN}" stroke-width="6"/>
    ${lbl(540, 850, 44, CYAN, '2. TUR YAKINDA:')}
    ${lbl(540, 930, 56, '#FFFFFF', 'RENK HAFIZASI TESTİ 🎨')}
    ${lbl(540, 1080, 46, YEL, 'TAKİP ET, KAÇIRMA 🔔')}
  </g>`);
  pop('#tease', teaseT + .2, 540, 890, .6, .35);
  const logoT = teaseT + 2.6;
  hide('#tease', logoT, .2);
  add(`<text id="logo" class="lbl" x="540" y="${CY}" text-anchor="middle" font-size="54" fill="#FFFFFF" letter-spacing="4" opacity="0">MİKRO DÜNYA</text>`);
  show('#logo', logoT + .2, .3);

  const TOTAL = logoT + 2.6;
  fadeInV(.3);
  fadeOutV(TOTAL - .4, .4);

  window.DURATION = TOTAL;
  window.seek = tt => { tl.seek(tt, false); SEEKERS.forEach(f => f(tt)); };
  window.seek(0);
})();
