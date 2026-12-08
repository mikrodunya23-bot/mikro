// Narrated digit-span memory test (EN), 1080x1920. Voice/sfx are local (espeak-ng + mbrola, no API)
// and mixed in separately by mix_en.py using the same timing_en.json this scene reads for visuals.
(function () {
  const M = window.TIMING_EN.marks, L = window.TIMING_EN.lines;
  const d = id => L[id].d;
  const CY = 960, W2 = 1080, H2 = 1920;
  const CARD = '#151B36', BORDER = '#2A3560', CYAN = '#4FE3FF', YEL = '#FFE45C', INK = '#0B1020';
  const lbl = (x, y, fs, fill, text, extra = '') => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" ${extra}>${text}</text>`;

  function fadeInV(dd = .4) { add(`<rect id="fiv" width="${W2}" height="${H2}" fill="${INK}"/>`, overlay); tl.to('#fiv', {opacity: 0, duration: dd}, 0); }
  function fadeOutV(t0, dd = .4) { add(`<rect id="fov" width="${W2}" height="${H2}" fill="${INK}" opacity="0"/>`, overlay); tl.to('#fov', {opacity: 1, duration: dd}, t0); }

  add(`<rect width="${W2}" height="${H2}" fill="${INK}"/>${rays(540, 620, 18, '#182049', .55)}<circle cx="540" cy="620" r="560" fill="#1B2550" opacity=".6"/>`);
  for (let i = 0; i < 26; i++) add(`<circle cx="${(R() * W2).toFixed(0)}" cy="${(R() * H2).toFixed(0)}" r="${(2 + R() * 3).toFixed(1)}" fill="${CYAN}" opacity=".18"/>`);

  // ============================================================= HOOK
  add(`<g id="title" opacity="0">
    <text class="lbl" x="540" y="700" text-anchor="middle" font-size="140">🧠</text>
    ${lbl(540, 840, 80, '#FFFFFF', 'MEMORY TEST')}
    ${lbl(540, 920, 40, CYAN, "How good is YOUR memory?")}
  </g>`);
  pop('#title', M.t_hook, 540, 860, .5, .4);
  tl.to('#title', {opacity: 0, duration: .2}, M.t_hook + d('hook') + .3);

  // ============================================================= shared: countdown "3 2 1" + recall ring
  add(`<text id="cdNum" class="lbl" x="540" y="${CY + 60}" text-anchor="middle" font-size="260" fill="${YEL}" opacity="0">3</text>`);
  add(`<g id="ring" opacity="0">
    <circle cx="540" cy="${CY}" r="220" fill="none" stroke="${BORDER}" stroke-width="22"/>
    <circle id="ringSweep" cx="540" cy="${CY}" r="220" fill="none" stroke="${CYAN}" stroke-width="22" stroke-linecap="round"
      pathLength="100" stroke-dasharray="100" stroke-dashoffset="0" transform="rotate(-90 540 ${CY})"/>
    <text class="lbl" x="540" y="${CY + 30}" text-anchor="middle" font-size="110" fill="#FFFFFF">🤔</text>
  </g>
  <text id="recallTxt" class="lbl" x="540" y="${CY + 330}" text-anchor="middle" font-size="48" fill="#FFFFFF" opacity="0">RECALL THEM!</text>`);

  function countdown(t0) {
    const slots = [[t0, '3'], [t0 + .35, '2'], [t0 + .7, '1']];
    slots.forEach(([t, txt]) => {
      tl.call(() => { document.getElementById('cdNum').textContent = txt; }, [], t - .001);
      tl.fromTo('#cdNum', {opacity: 0, scale: .4}, {opacity: 1, scale: 1, duration: .16, ease: 'back.out(3)', immediateRender: false}, t);
      tl.to('#cdNum', {opacity: 0, duration: .1}, t + .3);
    });
  }
  function recallWindow(t0, t1) {
    show('#ring,#recallTxt', t0, .15);
    tl.fromTo('#ringSweep', {strokeDashoffset: 0}, {strokeDashoffset: 100, duration: t1 - t0, ease: 'none', immediateRender: false}, t0);
    hide('#ring,#recallTxt', t1, .15);
  }

  // ============================================================= round builder
  function digitRow(id, digits, boxW, gap, fs, y) {
    const n = digits.length, totalW = n * boxW + (n - 1) * gap, x0 = 540 - totalW / 2;
    let g = `<g id="${id}">`;
    digits.forEach((dg, i) => { const x = x0 + i * (boxW + gap); g += `<rect x="${x}" y="${y}" width="${boxW}" height="${boxW * 1.15}" rx="18" fill="${CARD}" stroke="${CYAN}" stroke-width="5"/><text class="lbl mono" x="${x + boxW / 2}" y="${y + boxW * 1.15 * .72}" text-anchor="middle" font-size="${fs}" fill="#FFFFFF">${dg}</text>`; });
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
    return `<g id="${id}" opacity="0">${lbl(540, 120, 52, CYAN, `ROUND ${round} / ${total}`)}${dots}${lbl(540, 320, 56, '#FFFFFF', label)}</g>`;
  }
  function reveal(id, digits, y) {
    return `<g id="${id}" opacity="0">${lbl(540, y, 40, CYAN, 'THE ANSWER')}${lbl(540, y + 90, 76, YEL, digits.join(' '), 'letter-spacing="14"')}</g>`;
  }

  const DIGY = CY - 140;
  // ---- ROUND 1 (4 digits) ----
  const R1 = ['7', '4', '1', '9'];
  add(badge('b1', 1, 3, '4 DIGITS', ['#39FF6A', BORDER, BORDER]));
  add(digitRow('d1', R1, 160, 22, 92, DIGY));
  add(qmarkRow('q1', 4, 160, 22, DIGY));
  add(reveal('rv1', R1, CY + 420));
  tl.set('#d1,#q1', {opacity: 0}, 0);

  show('#b1', M.t_badge1, .15);
  countdown(M.t_cd1);
  show('#d1', M.t_digits1, .1); tl.fromTo('#d1', {scale: .85}, {scale: 1, duration: .25, ease: 'back.out(2)', immediateRender: false}, M.t_digits1);
  hide('#d1', M.t_digits1_end, .1); show('#q1', M.t_digits1_end, .1);
  recallWindow(M.t_r1_recall, M.t_ring1_end);
  hide('#q1', M.t_r1_reveal - .05, .05);
  pop('#rv1', M.t_r1_reveal, 540, CY + 500, .6, .3);
  hide('#b1,#rv1', M.t_round1_end, .15);

  // ---- ROUND 2 (6 digits) ----
  const R2 = ['3', '8', '0', '5', '2', '6'];
  add(badge('b2', 2, 3, '6 DIGITS', ['#39FF6A', '#39FF6A', BORDER]));
  add(digitRow('d2', R2, 128, 16, 72, DIGY));
  add(qmarkRow('q2', 6, 128, 16, DIGY));
  add(reveal('rv2', R2, CY + 420));
  tl.set('#d2,#q2', {opacity: 0}, 0);

  show('#b2', M.t_badge2, .15);
  countdown(M.t_cd2);
  show('#d2', M.t_digits2, .1); tl.fromTo('#d2', {scale: .85}, {scale: 1, duration: .25, ease: 'back.out(2)', immediateRender: false}, M.t_digits2);
  hide('#d2', M.t_digits2_end, .1); show('#q2', M.t_digits2_end, .1);
  recallWindow(M.t_r2_recall, M.t_ring2_end);
  hide('#q2', M.t_r2_reveal - .05, .05);
  pop('#rv2', M.t_r2_reveal, 540, CY + 500, .6, .3);
  hide('#b2,#rv2', M.t_round2_end, .15);

  // ---- ROUND 3 (9 digits) ----
  const R3 = ['6', '1', '4', '9', '7', '2', '0', '8', '3'];
  add(`<g id="b3" opacity="0">${lbl(540, 120, 52, CYAN, 'ROUND 3 / 3')}${['#39FF6A', '#39FF6A', '#39FF6A'].map((c, i) => `<circle cx="${480 + i * 60}" cy="200" r="16" fill="${c}"/>`).join('')}${lbl(540, 300, 56, '#FFFFFF', '9 DIGITS')}${lbl(540, 360, 32, YEL, 'most people fail here 😅')}</g>`);
  add(digitRow('d3', R3, 100, 12, 56, DIGY));
  add(qmarkRow('q3', 9, 100, 12, DIGY));
  add(reveal('rv3', R3, CY + 420));
  tl.set('#d3,#q3', {opacity: 0}, 0);

  show('#b3', M.t_badge3, .15);
  countdown(M.t_cd3);
  show('#d3', M.t_digits3, .1); tl.fromTo('#d3', {scale: .85}, {scale: 1, duration: .25, ease: 'back.out(2)', immediateRender: false}, M.t_digits3);
  hide('#d3', M.t_digits3_end, .1); show('#q3', M.t_digits3_end, .1);
  recallWindow(M.t_r3_recall, M.t_ring3_end);
  hide('#q3', M.t_r3_reveal - .05, .05);
  pop('#rv3', M.t_r3_reveal, 540, CY + 500, .6, .3);
  hide('#b3,#rv3', M.t_round3_end, .15);

  // ============================================================= FINAL: the science + CTA
  add(`<g id="fact" opacity="0">
    ${lbl(540, 500, 64, '#FFFFFF', "HERE'S THE SCIENCE")}
    <rect x="110" y="590" width="860" height="360" rx="34" fill="${CARD}" stroke="${YEL}" stroke-width="6"/>
    ${lbl(540, 680, 42, CYAN, 'The average person can hold')}
    ${lbl(540, 790, 110, YEL, '7 (±2)')}
    ${lbl(540, 880, 42, '#FFFFFF', 'digits in short-term memory')}
    <rect x="230" y="905" width="620" height="78" rx="39" fill="${INK}"/>
    ${lbl(540, 958, 32, CYAN, 'Miller, 1956 · "The Magic Number Seven"')}
  </g>`);
  pop('#fact', M.t_fact, 540, 770, .6, .4);
  hide('#fact', M.t_cta, .2);
  add(`<g id="cta" opacity="0">
    ${lbl(540, 720, 54, '#FFFFFF', 'WHICH ROUND')}
    ${lbl(540, 800, 54, '#FFFFFF', 'TRIPPED YOU UP?')}
    ${lbl(540, 900, 52, YEL, 'COMMENT BELOW 👇')}
  </g>`);
  pop('#cta', M.t_cta + .15, 540, 810, .6, .35);
  hide('#cta', M.t_tease, .2);
  add(`<g id="tease" opacity="0">
    <rect x="90" y="720" width="900" height="260" rx="34" fill="${CARD}" stroke="${CYAN}" stroke-width="6"/>
    ${lbl(540, 810, 40, CYAN, 'COMING UP NEXT:')}
    ${lbl(540, 890, 54, '#FFFFFF', 'THE COLOR MEMORY TEST 🎨')}
    ${lbl(540, 1040, 44, YEL, "FOLLOW SO YOU DON'T MISS IT 🔔")}
  </g>`);
  pop('#tease', M.t_tease + .15, 540, 850, .6, .35);
  hide('#tease', M.t_logo, .2);
  add(`<text id="logo" class="lbl" x="540" y="960" text-anchor="middle" font-size="52" fill="#FFFFFF" letter-spacing="4" opacity="0">MİKRO DÜNYA</text>`);
  show('#logo', M.t_logo + .2, .3);

  const TOTAL = M.t_total;
  fadeInV(.3);
  fadeOutV(TOTAL - .4, .4);

  window.DURATION = TOTAL;
  window.seek = tt => { tl.seek(tt, false); SEEKERS.forEach(f => f(tt)); };
  window.seek(0);
})();
