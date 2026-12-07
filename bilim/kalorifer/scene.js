// Silent "aha fact" explainer (1080x1920, NO audio): why radiators sit under windows — the convection loop.
(function () {
  const W2 = 1080, H2 = 1920;
  const INK = '#0B1020', CARD = '#151B36', BORDER = '#2A3560', CYAN = '#4FE3FF', YEL = '#FFE45C', ORANGE = '#FF8A3D', BLUE = '#5BA8FF', RED = '#FF5555';
  const lbl = (x, y, fs, fill, text, extra = '') => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" ${extra}>${text}</text>`;

  function fadeInV(d = .4) { add(`<rect id="fiv" width="${W2}" height="${H2}" fill="${INK}"/>`, overlay); tl.to('#fiv', {opacity: 0, duration: d}, 0); }
  function fadeOutV(t0, d = .4) { add(`<rect id="fov" width="${W2}" height="${H2}" fill="${INK}" opacity="0"/>`, overlay); tl.to('#fov', {opacity: 1, duration: d}, t0); }

  add(`<rect width="${W2}" height="${H2}" fill="${INK}"/>${rays(540, 960, 16, '#182049', .4)}`);
  for (let i = 0; i < 20; i++) add(`<circle cx="${(R() * W2).toFixed(0)}" cy="${(R() * H2).toFixed(0)}" r="${(2 + R() * 3).toFixed(1)}" fill="${CYAN}" opacity=".15"/>`);

  // ============================================================= HOOK
  const tHookIn = .3, tHookOut = 3.0;
  add(`<g id="hook" opacity="0">
    <text class="lbl" x="540" y="820" text-anchor="middle" font-size="110">🤔</text>
    ${lbl(540, 960, 70, '#FFFFFF', 'KALORİFERLER NEDEN')}
    ${lbl(540, 1050, 70, YEL, 'HEP PENCERE ALTINA')}
    ${lbl(540, 1140, 70, YEL, 'KONUR?')}
  </g>`);
  pop('#hook', tHookIn, 540, 980, .5, .4);
  tl.to('#hook', {opacity: 0, duration: .2}, tHookOut);

  // ============================================================= ROOM CROSS-SECTION
  const RX0 = 180, RX1 = 900, RY_CEIL = 620, RY_FLOOR = 1400;
  let room = `<g id="room" opacity="0">`;
  room += `<rect x="${RX0}" y="${RY_CEIL}" width="${RX1 - RX0}" height="${RY_FLOOR - RY_CEIL}" fill="#1B2458"/>`;
  room += `<rect x="${RX0}" y="${RY_CEIL - 30}" width="${RX1 - RX0}" height="34" fill="#0F1333"/>`; // ceiling cap
  room += `<rect x="${RX0}" y="${RY_FLOOR}" width="${RX1 - RX0}" height="60" fill="#0F1333"/>`;     // floor cap
  // window (upper-left wall)
  room += `<rect x="178" y="696" width="228" height="398" rx="10" fill="#0A0E24"/>`;
  room += `<rect x="190" y="708" width="204" height="374" rx="6" fill="#CFE8FF"/>`;
  room += `<path d="M292,708 V1082 M190,895 H394" stroke="#0A0E24" stroke-width="10"/>`;
  room += `<text x="238" y="770" font-size="40" opacity=".55">❄️</text><text x="340" y="850" font-size="34" opacity=".4">❄️</text>`;
  // radiator, just under the window
  room += `<g id="radiatorG"><rect x="200" y="1098" width="190" height="112" rx="14" fill="#E7ECFB"/><rect id="radGlow" x="200" y="1098" width="190" height="112" rx="14" fill="${ORANGE}" opacity="0"/>`;
  for (let i = 0; i < 6; i++) room += `<rect x="${222 + i * 28}" y="1108" width="12" height="92" rx="6" fill="#B9C3E8"/>`;
  room += `</g>`;
  // convection paths (invisible guides)
  room += `<path id="pFall" d="M232,700 L232,1095" fill="none" stroke="none"/>`;
  room += `<path id="pRise" d="M300,1150 L300,660 L860,660" fill="none" stroke="none"/>`;
  room += `<path id="pReturn" d="M860,660 L860,1360 L300,1360 L300,1190" fill="none" stroke="none"/>`;
  room += `<g id="roomFx"></g>`;
  room += `</g>`;
  add(room);
  show('#room', 3.3, .3);
  tl.to('#radGlow', {opacity: .35, duration: 1.2, yoyo: true, repeat: -1}, 4.0);

  const fx = () => document.getElementById('roomFx');
  const tFlowStart = 4.3, tFlowEnd = 32.6;
  // dense continuous streams: particle count tuned so several are always visible along each path
  flow(fx(), '#pFall', 170, tFlowStart, tFlowEnd, {colors: [BLUE, '#BFE0FF'], r: 10, dur: 1.1, glow: true});
  flow(fx(), '#pRise', 130, tFlowStart + .2, tFlowEnd, {colors: [ORANGE, YEL], r: 12, dur: 2.2, glow: true});
  flow(fx(), '#pReturn', 130, tFlowStart + .2, tFlowEnd, {colors: ['#BFE0FF', BLUE], r: 11, dur: 2.1, glow: true});

  // ============================================================= CAPTION CARDS (sequential, over the live diagram)
  function capCard(id, lines, t0, t1, y = 1560) {
    const html = `<g id="${id}" opacity="0"><rect x="60" y="${y - 60}" width="960" height="${lines.length > 1 ? 200 : 130}" rx="30" fill="${CARD}" stroke="${CYAN}" stroke-width="5"/>` +
      lines.map((l, i) => lbl(540, y + i * 70, 50, '#FFFFFF', l)).join('') + `</g>`;
    add(html);
    pop('#' + id, t0, 540, y, .6, .3);
    hide('#' + id, t1, .2);
  }
  capCard('capA', ['Tesadüf değil, saf fizik! ⚛️'], 4.1, 6.5);
  capCard('capB', ['Soğuk hava, pencere camından', 'aşağı süzülür ❄️'], 6.6, 10.0);
  capCard('capC', ['Kalorifer tam altında onu', 'karşılar ve ısıtır 🔥'], 10.1, 13.4);
  capCard('capD', ['Isınan hava yükselir,', 'tavana yayılır ⬆️'], 13.5, 16.8);
  capCard('capE', ['Odanın öbür ucunda soğuyup', 'yere iner, geri döner 🔄'], 16.9, 20.1);

  // ============================================================= PAYOFF
  const tPay = 20.4;
  add(`<g id="payoff" opacity="0">
    <rect x="80" y="1480" width="920" height="300" rx="34" fill="${CARD}" stroke="${YEL}" stroke-width="6"/>
    ${lbl(540, 1570, 48, CYAN, 'YANİ KALORİFER...')}
    ${lbl(540, 1660, 58, YEL, "ODANIN HAVASINI")}
    ${lbl(540, 1730, 58, YEL, 'DÖNDÜRÜYOR! 🌀')}
  </g>`);
  pop('#payoff', tPay, 540, 1630, .55, .35);
  const tPayOut = tPay + 3.3;
  hide('#payoff', tPayOut, .2);

  // ============================================================= BONUS: wrong vs right placement
  function miniRadiator(x, y, w, h, hot) {
    let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${hot ? ORANGE : '#E7ECFB'}"/>`;
    const ribs = 5, rw = w / (ribs * 2);
    for (let i = 0; i < ribs; i++) g += `<rect x="${x + rw + i * rw * 2}" y="${y + 8}" width="${rw}" height="${h - 16}" rx="${rw / 2}" fill="${hot ? '#FFC98A' : '#B9C3E8'}"/>`;
    return g;
  }
  function miniRoom(id, radX, hot) {
    // small schematic room with a person; radX = radiator x-position (210 = at window, 480 = room middle)
    let g = `<g id="${id}" opacity="0">`;
    g += `<rect x="120" y="1420" width="840" height="340" rx="28" fill="#1B2458" stroke="${BORDER}" stroke-width="4"/>`;
    g += `<rect x="150" y="1450" width="120" height="190" rx="8" fill="#CFE8FF" opacity=".9"/>`; // window, far-left
    g += miniRadiator(radX, 1666, 140, 70, hot); // radiator (sits just below the window, no overlap)
    // person (simple flat icon), feet near floor at x=820
    g += `<g transform="translate(800,1560)"><circle cx="0" cy="0" r="30" fill="#F6C89F"/><rect x="-26" y="26" width="52" height="90" rx="20" fill="${hot ? '#5BA8FF' : '#4CB572'}"/><rect x="-24" y="116" width="20" height="60" rx="8" fill="#2E3557"/><rect x="4" y="116" width="20" height="60" rx="8" fill="#2E3557"/></g>`;
    // cold-draft path guide (invisible; actual motion drawn via flow() particles, scheduled by caller)
    const draftD = radX < 300 ? `M210,1655 L${radX + 70},1700` : `M210,1655 Q480,1750 785,1670`;
    g += `<path id="${id}draft" d="${draftD}" fill="none" stroke="none"/><g id="${id}fx"></g>`;
    g += `<text x="${radX < 300 ? radX + 70 : 820}" y="${radX < 300 ? 1630 : 1500}" font-size="64" text-anchor="middle">${radX < 300 ? '✅' : '❌'}</text>`;
    g += `</g>`;
    return g;
  }
  add(`<text id="bonusLbl" class="lbl" x="540" y="1340" text-anchor="middle" font-size="44" fill="${CYAN}" opacity="0">PEKİ YA ORTAYA KONSAYDI?</text>`);
  add(miniRoom('wrongRoom', 480, false));
  add(miniRoom('rightRoom', 210, true));
  tl.set('#wrongRoom,#rightRoom', {opacity: 0}, 0);

  const tBonus1 = tPayOut + .3;
  show('#bonusLbl', tBonus1, .2);
  show('#wrongRoom', tBonus1, .3);
  flow(document.getElementById('wrongRoomfx'), '#wrongRoomdraft', 5, tBonus1 + .4, tBonus1 + 2.6, {colors: [BLUE, '#BFE0FF'], r: 13, dur: 1.1, glow: true});
  add(`<g id="wrongTxt" opacity="0">${lbl(540, 1810, 42, RED, 'Soğuk hava odayı geçip')}${lbl(540, 1865, 42, RED, 'ayaklarına ulaşır! 🥶')}</g>`);
  pop('#wrongTxt', tBonus1 + .8, 540, 1840, .6, .3);

  const tBonus2 = tBonus1 + 3.4;
  hide('#wrongRoom,#wrongTxt', tBonus2, .2);
  show('#rightRoom', tBonus2, .3);
  flow(document.getElementById('rightRoomfx'), '#rightRoomdraft', 4, tBonus2 + .4, tBonus2 + 2.0, {colors: [BLUE, '#BFE0FF'], r: 13, dur: .6, glow: true});
  add(`<g id="rightTxt" opacity="0">${lbl(540, 1810, 42, '#39FF6A', 'Soğuk havayı odaya')}${lbl(540, 1865, 42, '#39FF6A', 'yayılmadan yakalar! ✅')}</g>`);
  pop('#rightTxt', tBonus2 + .7, 540, 1840, .6, .3);

  const tBonusOut = tBonus2 + 3.2;
  hide('#bonusLbl,#rightRoom,#rightTxt,#room', tBonusOut, .2);

  // ============================================================= CTA + LOGO
  const tCta = tBonusOut + .25;
  add(`<g id="cta" opacity="0">
    ${lbl(540, 860, 58, '#FFFFFF', 'BUNU BİLİYOR')}
    ${lbl(540, 940, 58, '#FFFFFF', 'MUYDUN? 🤯')}
    ${lbl(540, 1050, 54, YEL, 'YORUMLARA YAZ 👇')}
  </g>`);
  pop('#cta', tCta, 540, 950, .6, .35);
  const tLogo = tCta + 2.9;
  hide('#cta', tLogo, .2);
  add(`<text id="logo" class="lbl" x="540" y="960" text-anchor="middle" font-size="54" fill="#FFFFFF" letter-spacing="4" opacity="0">MİKRO DÜNYA</text>`);
  show('#logo', tLogo + .2, .3);

  const TOTAL = tLogo + 2.6;
  fadeInV(.3);
  fadeOutV(TOTAL - .4, .4);

  window.DURATION = TOTAL;
  window.seek = tt => { tl.seek(tt, false); SEEKERS.forEach(f => f(tt)); };
  window.seek(0);
})();
