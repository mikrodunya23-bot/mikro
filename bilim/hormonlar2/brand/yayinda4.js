// Instagram story: "Episode 4 is live" (1080x1920) with the cover as a tilted poster and room for a link sticker.
(function () {
  const st = (x, y, fs, fill, text, sw = 14) => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#0B0820" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#140F3A"/>${rays(540, 900, 24, '#221B5C', .75)}`;
  for (let i = 0; i < 12; i++) s += heart(80 + R() * 920, 140 + R() * 1680, .8 + R(), ['#FF3D7F', '#FFE45C', '#7FD8FF'][i % 3], 'opacity=".18"');
  s += `<text class="lbl" x="540" y="290" text-anchor="middle" font-size="40" fill="#FFE45C" letter-spacing="10">AYNI GÜN, ÜÇ KALP KRİZİ!</text>`;
  s += st(540, 440, 150, '#FFFFFF', 'BÖLÜM 4') + `<g transform="rotate(-3 540 560)"><rect x="250" y="490" width="580" height="130" rx="24" fill="#E8443A" stroke="#0B0820" stroke-width="8"/><text class="lbl" x="540" y="585" text-anchor="middle" font-size="96" fill="#FFFFFF" letter-spacing="4">YAYINDA!</text></g>`;
  // live dot
  s += `<g><circle cx="300" cy="555" r="0" fill="#fff"/></g>`;
  // cover poster
  s += `<g transform="rotate(4 540 1100)"><rect x="285" y="660" width="510" height="906" rx="30" fill="#FFFFFF"/><image href="kapak_bolum4.png" x="300" y="675" width="480" height="853" preserveAspectRatio="xMidYMid slice"/></g>`;
  s += `<g transform="translate(860,1520) scale(.55)">${catSit('ec')}</g>`;
  s += `<g transform="rotate(-2 540 1690)"><rect x="170" y="1630" width="740" height="110" rx="55" fill="#FFFFFF" stroke="#0B0820" stroke-width="7"/><text class="lbl" x="540" y="1705" text-anchor="middle" font-size="50" fill="#140F3A">İZLEMEK İÇİN TIKLA 👆</text></g>`;
  s += `<text class="lbl" x="540" y="1810" text-anchor="middle" font-size="34" fill="#FFFFFF" letter-spacing="2">YARIN 20:00 · <tspan fill="#FF8FC2">BÖLÜM 5: KISKANÇLIK VE KIRIK KALP</tspan></text>`;
  A(s);
  show('#ec-eyesO', 0); hide('#ec-eyesC', 0);
})();
