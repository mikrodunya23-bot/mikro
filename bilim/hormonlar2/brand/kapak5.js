// Reels cover, episode 5 v2 (1080x1920): "Jealousy and a broken heart" — louder, higher contrast, more dramatic.
(function () {
  const st = (x, y, fs, fill, text, sw = 16, extra = '') => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#0A0612" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" ${extra}>${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#0A0612"/>`;
  s += rays(540, 980, 26, '#2A0A3A', .95);
  s += `<circle cx="540" cy="980" r="620" fill="#3A0A4A" opacity=".6"/>`;
  // harsh crack-of-light beams from the heart
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; s += `<path d="M540,980 L${540 + Math.cos(a) * 900},${980 + Math.sin(a) * 900}" stroke="#FF3B5C" stroke-width="5" opacity=".35"/>`; }
  s += st(540, 360, 100, '#FFFFFF', 'AYNI GÜN,') + st(540, 512, 122, '#FFE45C', 'ÜÇ KALP KRİZİ!', 17);
  // jealous Miraç, toxic green glow, bigger bolder speech bubble
  s += `<circle cx="280" cy="900" r="300" fill="#39FF6A" opacity=".32" filter="url(#blur8)"/>`;
  s += person('mi', AHMET, 70, 700, .92);
  s += `<g transform="rotate(-6 340 680)"><path d="M120,610 h380 a44,44 0 0 1 44,44 v90 a44,44 0 0 1 -44,44 h-230 l-56,52 l14,-52 h-108 a44,44 0 0 1 -44,-44 v-90 a44,44 0 0 1 44,-44Z" fill="#FFFFFF" stroke="#0A0612" stroke-width="8"/><text class="lbl" x="330" y="720" text-anchor="middle" font-size="72" fill="#2E7D32" letter-spacing="1">O DA KİM?!</text></g>`;
  // big glowing shattering heart with motion shards
  s += `<g filter="url(#glowBig)"><g transform="translate(820,1140)">
    <g transform="translate(-30,0) rotate(-18)"><path d="M0,-90 C-26,-190 -210,-180 -210,-26 C-210,90 -76,170 0,250 L18,118 L-12,66 L16,0 Z" fill="#FF2244" stroke="#0A0612" stroke-width="8"/></g>
    <g transform="translate(30,0) rotate(18)"><path d="M0,-90 C26,-190 210,-180 210,-26 C210,90 76,170 0,250 L18,118 L-12,66 L16,0 Z" fill="#FF2244" stroke="#0A0612" stroke-width="8"/></g>
  </g></g>`;
  // flying shard sparks + impact stars
  s += `<g>${[[640, 980], [1000, 1060], [700, 1340], [980, 820], [600, 1420]].map(([x, y], i) => star(x, y, 26 + (i % 3) * 14, i % 2 ? '#FFE45C' : '#FFFFFF', '', 4)).join('')}</g>`;
  s += `<path d="M960,900 L1010,840 M1020,900 L1060,860 M960,960 L1030,950" stroke="#FFE45C" stroke-width="10" stroke-linecap="round" opacity=".9"/>`;
  // badge
  s += `<g transform="rotate(-2.5 540 1560)"><rect x="60" y="1450" width="960" height="230" rx="36" fill="#0A0612" stroke="#FF2244" stroke-width="8"/><rect x="84" y="1474" width="912" height="182" rx="26" fill="#FFFFFF"/>` +
    `<text class="lbl" x="540" y="1548" text-anchor="middle" font-size="54" fill="#FF2244" letter-spacing="6">BÖLÜM 5</text>` +
    `<text class="lbl" x="540" y="1618" text-anchor="middle" font-size="58" fill="#0A0612">KISKANÇLIK VE KIRIK KALP</text></g>`;
  s += `<text class="lbl" x="540" y="1800" text-anchor="middle" font-size="38" fill="#FFFFFF" letter-spacing="7" opacity=".9">MİKRO DÜNYA</text>`;
  A(s);
  face('mi', {e: 'half', m: 'flat', brow: 14, browRot: 18}, 0);
})();
