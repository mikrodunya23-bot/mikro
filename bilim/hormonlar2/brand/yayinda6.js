// Instagram story: "FINAL is live" — celebratory, recaps the whole series, CTA to watch the finale + full playlist.
(function () {
  const st = (x, y, fs, fill, text, sw = 14) => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#2A1400" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#2A1400"/>${rays(540, 820, 26, '#4A2600', .85)}`;
  for (let i = 0; i < 40; i++) { const x = R() * 1080, y = R() * 1920, c = ['#FFE45C', '#FF3D7F', '#39FF6A', '#7FD8FF'][i % 4], r = 4 + R() * 9;
    s += i % 2 ? `<rect x="${x}" y="${y}" width="${r}" height="${r * 2}" rx="2" fill="${c}" opacity=".85" transform="rotate(${(R() * 360).toFixed(0)} ${x} ${y})"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".85"/>`; }
  s += `<text class="lbl" x="540" y="250" text-anchor="middle" font-size="36" fill="#FFE45C" letter-spacing="8">AYNI GÜN, ÜÇ KALP KRİZİ!</text>`;
  s += `<g transform="rotate(-2 540 390)"><rect x="140" y="320" width="800" height="150" rx="28" fill="#FF2244" stroke="#2A1400" stroke-width="9"/><text class="lbl" x="540" y="430" text-anchor="middle" font-size="86" fill="#FFFFFF" letter-spacing="4">FİNAL YAYINDA!</text></g>`;
  // cover poster with glow
  s += `<g transform="rotate(4 540 1020)"><rect x="275" y="590" width="530" height="920" rx="30" fill="#FFE45C" opacity=".5" filter="url(#blur8)"/><rect x="285" y="600" width="510" height="884" rx="28" fill="#FFFFFF"/><image href="kapak_bolum6.png" x="300" y="614" width="480" height="832" preserveAspectRatio="xMidYMid slice"/></g>`;
  s += `<g transform="translate(870,1440) scale(.56)">${catSit('ec')}</g>`;
  s += `<g transform="rotate(-2 540 1610)"><rect x="150" y="1555" width="780" height="110" rx="55" fill="#FFFFFF" stroke="#2A1400" stroke-width="7"/><text class="lbl" x="540" y="1630" text-anchor="middle" font-size="46" fill="#2A1400">İZLEMEK İÇİN TIKLA 👆</text></g>`;
  s += `<g transform="rotate(-1 540 1715)"><rect x="170" y="1680" width="740" height="76" rx="38" fill="#39FF6A" opacity=".3"/><text class="lbl" x="540" y="1733" text-anchor="middle" font-size="34" fill="#39FF6A">TÜM SERİYİ TEK YERDE İZLE 🎬</text></g>`;
  s += `<text class="lbl" x="540" y="1830" text-anchor="middle" font-size="32" fill="#FFFFFF" letter-spacing="2">6 BÖLÜM, 1 GÜN, <tspan fill="#FFE45C">3 KALP KRİZİ</tspan> — HEPSİ BİTTİ! ❤️‍🔥</text>`;
  A(s);
  show('#ec-eyesO', 0); hide('#ec-eyesC', 0);
})();
