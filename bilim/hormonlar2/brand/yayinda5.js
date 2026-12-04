// Instagram story v2: "Episode 5 is live" — bolder/punchier match for the redone cover, with a poll prompt.
(function () {
  const st = (x, y, fs, fill, text, sw = 14) => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#0A0612" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#0A0612"/>${rays(540, 860, 26, '#2A0A3A', .85)}`;
  for (let i = 0; i < 12; i++) s += heart(80 + R() * 920, 100 + R() * 1700, .8 + R(), ['#FF2244', '#FFE45C'][i % 2], 'opacity=".2"');
  s += `<text class="lbl" x="540" y="270" text-anchor="middle" font-size="38" fill="#FFE45C" letter-spacing="9">AYNI GÜN, ÜÇ KALP KRİZİ!</text>`;
  s += st(540, 420, 150, '#FFFFFF', 'BÖLÜM 5');
  s += `<g transform="rotate(-3 540 540)"><rect x="200" y="470" width="680" height="140" rx="26" fill="#FF2244" stroke="#0A0612" stroke-width="9"/><text class="lbl" x="540" y="570" text-anchor="middle" font-size="92" fill="#FFFFFF" letter-spacing="4">YAYINDA!</text></g>`;
  // cover poster, slightly bigger + glow border
  s += `<g transform="rotate(4 540 1080)"><rect x="275" y="640" width="530" height="942" rx="30" fill="#FF2244" opacity=".5" filter="url(#blur8)"/><rect x="285" y="650" width="510" height="906" rx="28" fill="#FFFFFF"/><image href="kapak_bolum5.png" x="300" y="665" width="480" height="853" preserveAspectRatio="xMidYMid slice"/></g>`;
  s += `<g transform="translate(870,1510) scale(.58)">${catSit('ec')}</g>`;
  s += `<g transform="rotate(-2 540 1660)"><rect x="150" y="1600" width="780" height="110" rx="55" fill="#FFFFFF" stroke="#0A0612" stroke-width="7"/><text class="lbl" x="540" y="1675" text-anchor="middle" font-size="48" fill="#0A0612">İZLEMEK İÇİN TIKLA 👆</text></g>`;
  s += `<g transform="rotate(-1 540 1770)"><rect x="200" y="1735" width="680" height="76" rx="38" fill="#39FF6A" opacity=".25"/><text class="lbl" x="540" y="1788" text-anchor="middle" font-size="36" fill="#39FF6A">SENCE O YABANCI KİM? 👀</text></g>`;
  s += `<text class="lbl" x="540" y="1870" text-anchor="middle" font-size="30" fill="#FFFFFF" letter-spacing="2">YARIN 20:00 · <tspan fill="#FF8FC2">BÖLÜM 6 · FİNAL: KUZEN SÜRPRİZİ!</tspan></text>`;
  A(s);
  show('#ec-eyesO', 0); hide('#ec-eyesC', 0);
})();
