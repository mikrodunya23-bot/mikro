// Reels cover, episode 6 FINAL (1080x1920): "Cousin Surprise!" — celebratory gold/confetti, matches the bolder v2 style.
(function () {
  const st = (x, y, fs, fill, text, sw = 16, extra = '') => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#2A1400" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" ${extra}>${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#2A1400"/>${rays(540, 960, 26, '#4A2600', .95)}<circle cx="540" cy="960" r="620" fill="#FFB347" opacity=".55"/>`;
  // confetti
  for (let i = 0; i < 46; i++) { const x = R() * 1080, y = R() * 1920, c = ['#FFE45C', '#FF3D7F', '#39FF6A', '#7FD8FF', '#FFFFFF'][i % 5], r = 4 + R() * 10;
    s += i % 2 ? `<rect x="${x}" y="${y}" width="${r}" height="${r * 2}" rx="2" fill="${c}" transform="rotate(${(R() * 360).toFixed(0)} ${x} ${y})"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`; }
  s += st(540, 340, 90, '#FFFFFF', 'AYNI GÜN,') + st(540, 480, 108, '#FFE45C', 'ÜÇ KALP KRİZİ!', 16);
  s += `<g transform="rotate(-2 540 600)"><rect x="150" y="520" width="780" height="160" rx="30" fill="#FF2244" stroke="#2A1400" stroke-width="10"/><text class="lbl" x="540" y="630" text-anchor="middle" font-size="96" fill="#FFFFFF" letter-spacing="8">FİNAL!</text></g>`;
  // door opens: Yasemin + Numan waving, Miraç relieved, "KUZEN!" badge
  s += person('mi', AHMET, 60, 760, .78);
  s += person('ya', MERYEM, 640, 740, .76) + person('nu', NUMAN, 840, 740, .76);
  s += `<g transform="rotate(-6 330 820)"><rect x="150" y="770" width="330" height="120" rx="40" fill="#39FF6A" stroke="#2A1400" stroke-width="8"/><text class="lbl" x="315" y="852" text-anchor="middle" font-size="58" fill="#0A2A10">KUZEN! 🎉</text></g>`;
  s += `<g>${[[150, 1000, 26], [960, 650, 22], [990, 1300, 24]].map(([x, y, r]) => star(x, y, r, '#FFE45C', '', 5)).join('')}</g>`;
  // three molecules together, celebratory row
  s += `<g transform="translate(220,1380) scale(.52)">${mol('d6', 'dopa')}</g><g transform="translate(540,1380) scale(.52)">${mol('a6', 'adr')}</g><g transform="translate(860,1380) scale(.62)">${mol('o6', 'oxy')}</g>`;
  s += `<g transform="rotate(-2.5 540 1560)"><rect x="60" y="1460" width="960" height="220" rx="36" fill="#2A1400" stroke="#FFE45C" stroke-width="8"/><rect x="84" y="1484" width="912" height="172" rx="26" fill="#FFFFFF"/>` +
    `<text class="lbl" x="540" y="1558" text-anchor="middle" font-size="52" fill="#FF2244" letter-spacing="6">BÖLÜM 6 · FİNAL</text>` +
    `<text class="lbl" x="540" y="1624" text-anchor="middle" font-size="56" fill="#2A1400">KUZEN SÜRPRİZİ!</text></g>`;
  s += `<text class="lbl" x="540" y="1800" text-anchor="middle" font-size="38" fill="#FFFFFF" letter-spacing="7" opacity=".9">MİKRO DÜNYA</text>`;
  A(s);
  face('mi', {e: 'happy', m: 'grin', blush: 1}, 0); face('ya', {e: 'happy', m: 'smile'}, 0); face('nu', {e: 'happy', m: 'grin'}, 0);
  armSet('nu', 'R', -150, 0);
})();
