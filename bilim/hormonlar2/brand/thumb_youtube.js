// YouTube thumbnail v2, horizontal (1920x1080). Punchier: hot red/orange bg, exaggerated shocked faces, big pulse number.
(function () {
  const st = (x, y, fs, fill, text, sw = 22, extra = '') => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#1A0208" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" ${extra}>${text}</text>`;
  let s = `<rect width="1920" height="1080" fill="#1A0208"/>`;
  // hot diagonal split: red-orange right, near-black left for the title to pop
  s += `<path d="M900,0 L1920,0 L1920,1080 L650,1080Z" fill="#B3122E"/><path d="M900,0 L1920,0 L1920,1080 L650,1080Z" fill="url(#gO)" opacity=".35"/>`;
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += `<path d="M1500,540 L${1500 + Math.cos(a) * 1400},${540 + Math.sin(a) * 1400}" stroke="#FFE45C" stroke-width="7" opacity=".3"/>`; }
  s += `<circle cx="1500" cy="540" r="720" fill="#FF4B2E" opacity=".3"/>`;
  // brain, bigger, glowing hot
  s += `<g transform="translate(1310,30) scale(1.08)">${brainSide('bz', 0, 0, 1.0, {head: false, window: 0, marks: .4})}</g>`;
  // characters: exaggerated shocked / heart-eyes, bigger, closer to camera, overlapping the split line
  s += person('mi', AHMET, 1050, 480, .74);
  s += person('ya', MERYEM, 1430, 460, .74);
  s += `<g transform="translate(1800,880) scale(.46)">${catSit('ec')}</g>`;
  // giant pulse readout, top right corner — most "clickbait" element
  s += `<g transform="rotate(3 1780 120)"><rect x="1620" y="40" width="300" height="150" rx="26" fill="#FFFFFF" stroke="#1A0208" stroke-width="10"/>${heart(1680, 108, 2.0, '#FF2244', 'filter="url(#glow)"')}<text class="lbl" x="1860" y="138" text-anchor="end" font-size="86" fill="#FF2244">165</text></g>`;
  // huge bold title, left, max legibility, slight diagonal energy
  s += st(520, 340, 196, '#FFFFFF', 'ÜÇ KALP', 24);
  s += `<g transform="rotate(-2 520 560)">${st(520, 560, 196, '#FFE45C', 'KRİZİ!', 24)}</g>`;
  s += `<g transform="rotate(-3 420 790)"><rect x="100" y="722" width="640" height="150" rx="30" fill="#FF2244" stroke="#1A0208" stroke-width="12"/><text class="lbl" x="420" y="822" text-anchor="middle" font-size="76" fill="#FFFFFF" letter-spacing="2">TAM BÖLÜM</text></g>`;
  s += `<text class="lbl" x="420" y="950" text-anchor="middle" font-size="58" fill="#FFFFFF" letter-spacing="1">BİR GÜNDE <tspan fill="#FFE45C">TAM 3 KEZ!</tspan></text>`;
  A(s);
  face('mi', {e: 'big', m: 'scream', brow: -18}, 0); face('ya', {e: 'heart', m: 'grin', blush: 1}, 0);
  show('#ec-eyesO', 0); hide('#ec-eyesC', 0);
  rglow('bz', 'vta', 0, 'gY', 100, {pulse: 0}); rglow('bz', 'amyg', 0, 'gR', 110, {pulse: 0}); rglow('bz', 'hypo', 0, 'gP', 100, {pulse: 0});
})();
