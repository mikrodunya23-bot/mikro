// Reels cover, episode 3 (1080x1920): "Adrenaline roller coaster". Important content inside the 3:4 crop (y 240–1680).
(function () {
  const st = (x, y, fs, fill, text, sw = 14) => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#2A0612" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#B3122E"/>${rays(540, 1000, 22, '#CC1F3D', .9)}<circle cx="540" cy="1000" r="520" fill="#FF4B5C" opacity=".35"/>`;
  s += st(540, 400, 104, '#FFFFFF', 'AYNI GÜN,') + st(540, 560, 122, '#FFE45C', 'ÜÇ KALP KRİZİ!', 16);
  // track + cart diving down
  s += `<path d="M-40,760 C260,700 420,760 560,960 C680,1130 820,1250 1120,1210" stroke="#2A0612" stroke-width="30" fill="none"/><path d="M-40,760 C260,700 420,760 560,960 C680,1130 820,1250 1120,1210" stroke="#FFE45C" stroke-width="8" stroke-dasharray="14 28" fill="none"/>`;
  s += `<g transform="translate(560,1000) rotate(38)"><g transform="translate(-170,-330) scale(.42)">${char('ca', AHMET)}</g><g transform="translate(-10,-330) scale(.42)">${char('cm', MERYEM)}</g>` +
    `<rect x="-200" y="-80" width="380" height="130" rx="34" fill="#3A6FFF" stroke="#2A0612" stroke-width="6"/><circle cx="-130" cy="56" r="30" fill="#1E2A60"/><circle cx="110" cy="56" r="30" fill="#1E2A60"/></g>`;
  // adrenaline molecule + heart rate
  s += `<g transform="translate(200,1240) scale(.9)">${mol('ad', 'adr')}</g>`;
  s += `<g><rect x="700" y="660" width="320" height="110" rx="30" fill="#2A0612"/>${heart(770, 712, 1.8, '#FF3B5C')}<text class="lbl" x="990" y="742" text-anchor="end" font-size="70" fill="#FFFFFF">165</text></g>`;
  s += `<g>${star(940, 920, 30, '#FFE45C')}${star(120, 680, 26, '#FFFFFF')}</g>`;
  s += `<g transform="rotate(-3 540 1530)"><rect x="80" y="1430" width="920" height="200" rx="40" fill="#2A0612"/><rect x="100" y="1450" width="880" height="160" rx="30" fill="#FFFFFF"/>` +
    `<text class="lbl" x="540" y="1520" text-anchor="middle" font-size="52" fill="#E8203F" letter-spacing="6">BÖLÜM 3</text>` +
    `<text class="lbl" x="540" y="1590" text-anchor="middle" font-size="52" fill="#2A0612">ADRENALİN ROLLER COASTER'I</text></g>`;
  s += `<text class="lbl" x="540" y="1760" text-anchor="middle" font-size="36" fill="#FFFFFF" letter-spacing="6" opacity=".85">MİKRO DÜNYA</text>`;
  A(s);
  ['ca', 'cm'].forEach(id => { face(id, {e: 'big', m: 'scream'}, 0); armSet(id, 'L', 150, 0); armSet(id, 'R', -150, 0); });
})();
