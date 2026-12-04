// Reels cover, episode 5 (1080x1920): "Jealousy and a broken heart". Important content inside the 3:4 crop (y 240–1680).
(function () {
  const st = (x, y, fs, fill, text, sw = 14) => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#10132A" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#2E3557"/>${rays(540, 1000, 22, '#3A4268', .9)}`;
  for (let i = 0; i < 70; i++) s += `<rect x="${(R() * 1160 - 40).toFixed(0)}" y="${(R() * 1920).toFixed(0)}" width="5" height="${(40 + R() * 40).toFixed(0)}" rx="2" fill="#AFC3FF" opacity=".35" transform="rotate(12)"/>`;
  s += st(540, 400, 104, '#FFFFFF', 'AYNI GÜN,') + st(540, 560, 122, '#FFE45C', 'ÜÇ KALP KRİZİ!', 16);
  // jealous Miraç with a green aura and a "who's that?!" bubble
  s += `<circle cx="300" cy="900" r="260" fill="#5BD15B" opacity=".28" filter="url(#blur8)"/>`;
  s += person('mi', AHMET, 110, 680, .8);
  s += `<g transform="rotate(-5 330 700)"><path d="M140,640 h330 a40,40 0 0 1 40,40 v70 a40,40 0 0 1 -40,40 h-200 l-50,46 l12,-46 h-92 a40,40 0 0 1 -40,-40 v-70 a40,40 0 0 1 40,-40Z" fill="#FFFFFF" stroke="#10132A" stroke-width="6"/><text class="lbl" x="305" y="732" text-anchor="middle" font-size="58" fill="#2E7D32">O da kim?!</text></g>`;
  // cracked heart
  s += `<g transform="translate(790,1050)"><g transform="translate(-22,0) rotate(-12)"><path d="M0,-70 C-20,-150 -170,-140 -170,-20 C-170,70 -60,130 0,190 L14,90 L-10,50 L12,0 Z" fill="#E53950" stroke="#10132A" stroke-width="6"/></g>` +
    `<g transform="translate(22,0) rotate(12)"><path d="M0,-70 C20,-150 170,-140 170,-20 C170,70 60,130 0,190 L14,90 L-10,50 L12,0 Z" fill="#E53950" stroke="#10132A" stroke-width="6"/></g></g>`;
  s += `<g transform="translate(880,1330) scale(.7)">${star(0, 0, 40, '#FFE45C', '', 6)}</g>`;
  s += `<g transform="rotate(-3 540 1530)"><rect x="80" y="1430" width="920" height="200" rx="40" fill="#10132A"/><rect x="100" y="1450" width="880" height="160" rx="30" fill="#FFFFFF"/>` +
    `<text class="lbl" x="540" y="1520" text-anchor="middle" font-size="52" fill="#5A6FB0" letter-spacing="6">BÖLÜM 5</text>` +
    `<text class="lbl" x="540" y="1590" text-anchor="middle" font-size="56" fill="#10132A">KISKANÇLIK VE KIRIK KALP</text></g>`;
  s += `<text class="lbl" x="540" y="1760" text-anchor="middle" font-size="36" fill="#FFFFFF" letter-spacing="6" opacity=".85">MİKRO DÜNYA</text>`;
  A(s);
  face('mi', {e: 'half', m: 'flat', brow: 10, browRot: 14}, 0);
})();
