// YouTube thumbnail v3, horizontal (1920x1080). Characters + brain are the hero, centered and large; title is a compact corner banner.
(function () {
  const st = (x, y, fs, fill, text, sw = 20, extra = '') => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#1A0208" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" ${extra}>${text}</text>`;
  let s = `<rect width="1920" height="1080" fill="#B3122E"/>`;
  s += rays(960, 560, 22, '#FFE45C', .18);
  s += `<circle cx="960" cy="560" r="760" fill="#FF4B2E" opacity=".4"/>`;
  s += `<rect x="0" y="0" width="1920" height="1080" fill="url(#gVig)"/>`;
  // brain, big, centered-top, behind/above the characters
  s += `<g transform="translate(610,-30) scale(1.55)">${brainSide('bz', 0, 0, 1.0, {head: false, window: 0, marks: .45})}</g>`;
  // characters: large, centered, front and center — the clear hero of the frame
  s += person('mi', AHMET, 560, 330, 1.18);
  s += person('ya', MERYEM, 1040, 310, 1.18);
  s += `<g transform="translate(1540,860) scale(.62)">${catSit('ec')}</g>`;
  // compact title banner, top-left corner (no longer eating half the frame)
  s += `<g transform="rotate(-2 300 110)"><rect x="40" y="30" width="560" height="170" rx="30" fill="#0A0612" stroke="#FFE45C" stroke-width="10"/>` +
    st(320, 100, 70, '#FFFFFF', 'ÜÇ KALP', 14) + st(320, 175, 72, '#FFE45C', 'KRİZİ!', 14) + `</g>`;
  s += `<g transform="rotate(-2 220 250)"><rect x="40" y="218" width="360" height="86" rx="22" fill="#FFFFFF" stroke="#1A0208" stroke-width="8"/><text class="lbl" x="220" y="275" text-anchor="middle" font-size="46" fill="#B3122E">TAM BÖLÜM</text></g>`;
  // pulse readout, top right
  s += `<g transform="rotate(3 1800 115)"><rect x="1660" y="35" width="260" height="140" rx="24" fill="#FFFFFF" stroke="#1A0208" stroke-width="10"/>${heart(1715, 100, 1.7, '#FF2244', 'filter="url(#glow)"')}<text class="lbl" x="1890" y="128" text-anchor="end" font-size="76" fill="#FF2244">165</text></g>`;
  s += `<g transform="rotate(-1 960 1000)"><rect x="560" y="945" width="800" height="100" rx="40" fill="#0A0612" opacity=".88"/><text class="lbl" x="960" y="1016" text-anchor="middle" font-size="54" fill="#FFFFFF">BİR GÜNDE <tspan fill="#FFE45C">TAM 3 KEZ!</tspan></text></g>`;
  A(s);
  face('mi', {e: 'big', m: 'scream', brow: -18}, 0); face('ya', {e: 'heart', m: 'grin', blush: 1}, 0);
  show('#ec-eyesO', 0); hide('#ec-eyesC', 0);
  rglow('bz', 'vta', 0, 'gY', 100, {pulse: 0}); rglow('bz', 'amyg', 0, 'gR', 110, {pulse: 0}); rglow('bz', 'hypo', 0, 'gP', 100, {pulse: 0});
})();
