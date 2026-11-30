// Instagram story "new series" announcement (1080x1920), same layout as the Gizemli Kurye story.
(function () {
  const st = (x, y, fs, fill, text, sw = 14, extra = '') => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#0B0820" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" ${extra}>${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#140F3A"/>${rays(540, 760, 24, '#221B5C', .7)}`;
  for (let i = 0; i < 14; i++) s += heart(80 + R() * 920, 120 + R() * 1700, .8 + R() * 1.2, ['#FF3D7F', '#FFE45C', '#FF5A5A'][i % 3], `opacity=".18"`);
  s += `<text class="lbl" x="540" y="300" text-anchor="middle" font-size="42" fill="#FFFFFF" letter-spacing="10"><tspan fill="#FFE45C">MİKRO DÜNYA</tspan> SUNAR</text>`;
  s += st(540, 440, 116, '#FFFFFF', 'AYNI GÜN,') + st(540, 600, 168, '#FFE45C', 'ÜÇ KALP', 16) + st(540, 760, 168, '#FF3D7F', 'KRİZİ!', 16);
  s += `<g transform="rotate(-1.5 540 850)"><rect x="110" y="800" width="860" height="120" rx="40" fill="#FFFFFF" stroke="#0B0820" stroke-width="7"/>` +
    `<text class="lbl" x="540" y="852" text-anchor="middle" font-size="38" fill="#140F3A">AŞK, KORKU, HEYECAN…</text><text class="lbl" x="540" y="900" text-anchor="middle" font-size="38" fill="#FF3D7F">HEPSİ KALPTE DEĞİL, BEYİNDE!</text></g>`;
  // cast row: Miraç, brain with three lights, Yasemin, Ege
  s += person('mi', AHMET, 70, 950, .44) + person('ya', MERYEM, 690, 950, .44);
  s += brainSide('bz', 540 - 520 * .36, 1110 - 300 * .36, .36, {head: false, window: 0, marks: .3});
  s += `<g transform="translate(940,1310) scale(.55)">${catSit('ec')}</g>`;
  s += `<g transform="rotate(-2 540 1400)"><rect x="140" y="1350" width="800" height="100" fill="#E8443A" stroke="#0B0820" stroke-width="7"/><text class="lbl" x="540" y="1420" text-anchor="middle" font-size="50" fill="#FFFFFF" letter-spacing="1">HER GÜN 20:00'DE YENİ BÖLÜM!</text></g>`;
  const eps = [['1. GÜN', 'BÖLÜM 1', 'KAHVE ÇARPIŞMASI'], ['2. GÜN', 'BÖLÜM 2', '47 MESAJ VE BİR KEDİ'], ['3. GÜN', 'BÖLÜM 3', 'ADRENALİN COASTER'], ['4. GÜN', 'BÖLÜM 4', 'SARILMANIN SIRRI'], ['5. GÜN', 'BÖLÜM 5', 'KISKANÇLIK VE KIRIK KALP'], ['6. GÜN', 'FİNAL', 'KUZEN SÜRPRİZİ!']];
  s += `<rect x="90" y="1480" width="900" height="380" rx="20" fill="#0B0820" stroke="#FFE45C" stroke-width="6"/>`;
  eps.forEach(([d, n, x], i) => { const y = 1530 + i * 46, f = i === 5; s += `<text class="lbl" font-size="31" letter-spacing="1"><tspan x="125" y="${y}" fill="#FFE45C">${d}</tspan><tspan x="265" y="${y}" fill="${f ? '#FFE45C' : '#FF8FC2'}">${n}</tspan><tspan x="430" y="${y}" fill="${f ? '#FFE45C' : '#FFFFFF'}">${x}</tspan></text>`; });
  s += `<path d="M120,1800 H960" stroke="#FFE45C" stroke-opacity=".35" stroke-width="3" stroke-dasharray="10 8"/><text class="lbl" x="540" y="1842" text-anchor="middle" font-size="34" fill="#FFFFFF" letter-spacing="2">TAKİP ET, <tspan fill="#FFE45C">HİÇBİR BÖLÜMÜ KAÇIRMA!</tspan></text>`;
  A(s);
  face('mi', {e: 'heart', m: 'grin', blush: 1}, 0); face('ya', {e: 'happy', m: 'smile', blush: 1}, 0);
  rglow('bz', 'vta', 0, 'gY', 90, {d: .01}); rglow('bz', 'amyg', 0, 'gR', 90, {d: .01}); rglow('bz', 'hypo', 0, 'gP', 90, {d: .01});
})();
