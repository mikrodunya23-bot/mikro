// Reels cover, episode 1 (1080x1920). Everything important sits inside the 3:4 grid crop (y 240–1680).
(function () {
  const st = (x, y, fs, fill, text, sw = 14, extra = '') => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#1A1033" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" ${extra}>${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#FFB347"/>${rays(540, 1000, 22, '#FFC870', .9)}<circle cx="540" cy="1000" r="520" fill="#FFE07A" opacity=".55"/>`;
  // title
  s += st(540, 400, 104, '#FFFFFF', 'AYNI GÜN,') + st(540, 560, 122, '#FF3D7F', 'ÜÇ KALP KRİZİ!', 16);
  // characters + flying coffee
  s += person('mi', AHMET, 140, 660, .82) + person('ya', MERYEM, 560, 660, .82);
  s += `<g transform="translate(905,770) rotate(-24) scale(1.5)">${coffeeCup('cup')}</g>`;
  s += `<g>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${820 + i * 26}" cy="${700 - (i % 3) * 28}" r="${10 + (i % 2) * 6}" fill="#8A5A3E"/>`).join('')}</g>`;
  s += `<g transform="translate(470,860)">${heart(0, 0, 4.4, '#FF3D7F', 'stroke="#1A1033" stroke-width="3"')}</g>`;
  s += `<g>${star(250, 690, 34, '#FFFFFF')}${star(880, 1000, 28, '#FFFFFF')}${star(160, 1080, 22, '#FFFFFF')}</g>`;
  // episode badge
  s += `<g transform="rotate(-3 540 1530)"><rect x="150" y="1430" width="780" height="200" rx="40" fill="#1A1033"/><rect x="170" y="1450" width="740" height="160" rx="30" fill="#FFFFFF"/>` +
    `<text class="lbl" x="540" y="1520" text-anchor="middle" font-size="52" fill="#FF3D7F" letter-spacing="6">BÖLÜM 1</text>` +
    `<text class="lbl" x="540" y="1590" text-anchor="middle" font-size="60" fill="#1A1033">KAHVE ÇARPIŞMASI</text></g>`;
  s += `<text class="lbl" x="540" y="1760" text-anchor="middle" font-size="36" fill="#1A1033" letter-spacing="6" opacity=".8">MİKRO DÜNYA</text>`;
  A(s);
  face('mi', {e: 'heart', m: 'grin', blush: 1}, 0); face('ya', {e: 'big', m: 'o', blush: 1}, 0);
  armSet('ya', 'R', -140, 0); armSet('mi', 'R', 38, 0);
})();
