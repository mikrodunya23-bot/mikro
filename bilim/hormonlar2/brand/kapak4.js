// Reels cover, episode 4 (1080x1920): "The secret of the hug". Important content inside the 3:4 crop (y 240–1680).
(function () {
  const st = (x, y, fs, fill, text, sw = 14) => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#2A0A33" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#7A1F6E"/>${rays(540, 1000, 22, '#8E2A80', .9)}<circle cx="540" cy="1000" r="520" fill="url(#gP)" opacity=".75"/>`;
  s += st(540, 400, 104, '#FFFFFF', 'AYNI GÜN,') + st(540, 560, 122, '#FFE45C', 'ÜÇ KALP KRİZİ!', 16);
  // the hug, Ege squeezing in, floating hearts
  s += person('mi', AHMET, 250, 650, .82) + person('ya', MERYEM, 440, 650, .82);
  s += `<g transform="translate(560,1395) scale(.62)">${catSit('ec')}</g>`;
  for (let i = 0; i < 7; i++) s += heart(250 + i * 95, 650 - (i % 2) * 55, 1.4 + (i % 3) * .4, i % 2 ? '#FF7FB0' : '#FFC2DA');
  // oxytocin molecule + calm heart rate
  s += `<g transform="translate(900,980) scale(.8)">${mol('ox', 'oxy')}</g>`;
  s += `<g><rect x="60" y="660" width="300" height="110" rx="30" fill="#2A0A33"/>${heart(130, 712, 1.8, '#FF7FB0')}<text class="lbl" x="330" y="742" text-anchor="end" font-size="70" fill="#FFFFFF">75</text></g>`;
  s += `<g transform="rotate(-6 860 1250)"><rect x="700" y="1200" width="330" height="90" rx="45" fill="#FFFFFF"/><text class="lbl" x="865" y="1260" text-anchor="middle" font-size="42" fill="#C2185B">Güvendesin.</text></g>`;
  s += `<g transform="rotate(-3 540 1530)"><rect x="110" y="1430" width="860" height="200" rx="40" fill="#2A0A33"/><rect x="130" y="1450" width="820" height="160" rx="30" fill="#FFFFFF"/>` +
    `<text class="lbl" x="540" y="1520" text-anchor="middle" font-size="52" fill="#E0447F" letter-spacing="6">BÖLÜM 4</text>` +
    `<text class="lbl" x="540" y="1590" text-anchor="middle" font-size="60" fill="#2A0A33">SARILMANIN SIRRI</text></g>`;
  s += `<text class="lbl" x="540" y="1760" text-anchor="middle" font-size="36" fill="#FFFFFF" letter-spacing="6" opacity=".85">MİKRO DÜNYA</text>`;
  A(s);
  armSet('mi', 'R', -96, 0); face('mi', {e: 'happy', m: 'smile', blush: 1}, 0); face('ya', {e: 'happy', m: 'smile', blush: 1}, 0);
  tl.set('#ya-head', {rotation: -6, svgOrigin: '200 330'}, 0); show('#ec-eyesO', 0); hide('#ec-eyesC', 0);
})();
