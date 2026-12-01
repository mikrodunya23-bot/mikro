// Reels cover, episode 2 (1080x1920): "47 messages and a cat". Important content inside the 3:4 crop (y 240–1680).
(function () {
  const st = (x, y, fs, fill, text, sw = 14) => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#0B0820" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#1B2A6B"/>${rays(540, 1000, 22, '#26398A', .9)}<circle cx="540" cy="1000" r="520" fill="#3A56C8" opacity=".35"/>`;
  s += st(540, 400, 104, '#FFFFFF', 'AYNI GÜN,') + st(540, 560, 122, '#FFE45C', 'ÜÇ KALP KRİZİ!', 16);
  // Miraç glued to his phone with "typing..." bubble and 47 counter
  s += person('mi', AHMET, 60, 680, .8, {leftHand: phoneProp(114, 590)});
  s += `<g transform="rotate(-6 330 760)"><rect x="220" y="700" width="240" height="96" rx="40" fill="#FFFFFF" stroke="#0B0820" stroke-width="6"/>${[0, 1, 2].map(i => `<circle cx="${290 + i * 50}" cy="748" r="14" fill="#7A7FA8"/>`).join('')}</g>`;
  s += `<g><circle cx="150" cy="700" r="62" fill="#FF3B5C" stroke="#0B0820" stroke-width="6"/><text class="lbl" x="150" y="722" text-anchor="middle" font-size="60" fill="#FFFFFF">47</text></g>`;
  // Ege bursting out of the bin, lid flying
  s += `<g transform="translate(780,1400) scale(.9)">${binSvg('bn')}</g><g transform="translate(900,780) rotate(-30) scale(.9)">${lidSvg('ld')}</g>`;
  s += `<g transform="translate(760,1050) scale(.95)">${catJump('cj')}</g>`;
  s += `<g>${star(560, 900, 30, '#FFE45C')}${star(990, 1190, 24, '#FFFFFF')}</g>`;
  s += `<text class="lbl" x="1010" y="860" text-anchor="middle" font-size="120" fill="#FFE45C" stroke="#0B0820" stroke-width="10" paint-order="stroke" transform="rotate(14 1010 860)">!</text>`;
  s += `<g transform="rotate(-3 540 1530)"><rect x="110" y="1430" width="860" height="200" rx="40" fill="#0B0820"/><rect x="130" y="1450" width="820" height="160" rx="30" fill="#FFFFFF"/>` +
    `<text class="lbl" x="540" y="1520" text-anchor="middle" font-size="52" fill="#FF3D7F" letter-spacing="6">BÖLÜM 2</text>` +
    `<text class="lbl" x="540" y="1590" text-anchor="middle" font-size="58" fill="#0B0820">47 MESAJ VE BİR KEDİ!</text></g>`;
  s += `<text class="lbl" x="540" y="1760" text-anchor="middle" font-size="36" fill="#FFFFFF" letter-spacing="6" opacity=".8">MİKRO DÜNYA</text>`;
  A(s);
  face('mi', {e: 'big', m: 'grin', sweat: 1}, 0); armSet('mi', 'L', -60, 0);
})();
