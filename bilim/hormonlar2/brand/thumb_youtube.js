// YouTube thumbnail, horizontal (1920x1080). Must read at small size: few elements, huge bold type, strong contrast.
(function () {
  const st = (x, y, fs, fill, text, sw = 18, extra = '') => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#0A0612" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" ${extra}>${text}</text>`;
  let s = `<rect width="1920" height="1080" fill="#0A0612"/>${rays(1920, 540, 20, '#2A0A3A', .9)}`;
  s += `<circle cx="1920" cy="540" r="900" fill="#3A0A4A" opacity=".55"/>`;
  // right side: characters, cat, cracked/beating heart motif behind a brain
  s += `<g transform="translate(1360,60) scale(1.0)">${brainSide('bz', 0, 0, 1.0, {head: false, window: 0, marks: .35})}</g>`;
  s += person('mi', AHMET, 1230, 560, .62);
  s += person('ya', MERYEM, 1560, 540, .62);
  s += `<g transform="translate(1720,900) scale(.5)">${catSit('ec')}</g>`;
  // left: huge bold title, max 2 short lines, giant stroke for legibility
  s += st(560, 380, 180, '#FFFFFF', 'ÜÇ KALP', 22);
  s += st(560, 580, 180, '#FFE45C', 'KRİZİ!', 22);
  s += `<g transform="rotate(-3 420 760)"><rect x="140" y="700" width="560" height="130" rx="28" fill="#FF2244" stroke="#0A0612" stroke-width="10"/><text class="lbl" x="420" y="790" text-anchor="middle" font-size="68" fill="#FFFFFF" letter-spacing="2">TAM BÖLÜM</text></g>`;
  s += `<g transform="translate(140,900)">${heart(0, 0, 3.2, '#FF3B5C', 'filter="url(#glow)"')}</g><text class="lbl" x="230" y="935" font-size="64" fill="#FFFFFF">x3</text>`;
  A(s);
  face('mi', {e: 'heart', m: 'grin', blush: 1}, 0); face('ya', {e: 'happy', m: 'smile', blush: 1}, 0);
  show('#ec-eyesO', 0); hide('#ec-eyesC', 0);
  rglow('bz', 'vta', 0, 'gY', 95, {pulse: 0}); rglow('bz', 'amyg', 0, 'gR', 95, {pulse: 0}); rglow('bz', 'hypo', 0, 'gP', 95, {pulse: 0});
})();
