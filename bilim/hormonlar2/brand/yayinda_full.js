// Instagram story: the FULL combined episode is now on YouTube. Vertical (1080x1920), punchy, with a clear link-sticker slot.
(function () {
  const st = (x, y, fs, fill, text, sw = 14) => `<text class="lbl" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${fill}" stroke="#1A0208" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${text}</text>`;
  let s = `<rect width="1080" height="1920" fill="#B3122E"/>${rays(540, 760, 24, '#FFE45C', .14)}<circle cx="540" cy="760" r="620" fill="#FF4B2E" opacity=".4"/>`;
  s += `<rect width="1080" height="1920" fill="url(#gVig)"/>`;
  s += `<text class="lbl" x="540" y="250" text-anchor="middle" font-size="36" fill="#FFE45C" letter-spacing="9">AYNI GÜN, ÜÇ KALP KRİZİ!</text>`;
  s += `<g transform="rotate(-2 540 390)"><rect x="100" y="320" width="880" height="150" rx="28" fill="#0A0612" stroke="#FFE45C" stroke-width="9"/><text class="lbl" x="540" y="430" text-anchor="middle" font-size="78" fill="#FFFFFF" letter-spacing="2">TÜM BÖLÜMLER</text></g>`;
  s += `<g transform="rotate(-2 540 540)"><rect x="220" y="490" width="640" height="130" rx="40" fill="#FFE45C" stroke="#1A0208" stroke-width="9"/><text class="lbl" x="540" y="580" text-anchor="middle" font-size="70" fill="#B3122E" letter-spacing="2">TEK VİDEODA!</text></g>`;
  // horizontal video framed as a little "player" card (keeps the 16:9 thumbnail honest, not stretched into a phone poster)
  s += `<g transform="rotate(2 540 1060)"><rect x="140" y="860" width="800" height="470" rx="26" fill="#FFE45C" opacity=".55" filter="url(#blur8)"/><rect x="150" y="870" width="780" height="438" rx="20" fill="#0A0612"/><image href="thumbnail_youtube.png" x="162" y="882" width="756" height="414" rx="12" preserveAspectRatio="xMidYMid slice"/>` +
    `<circle cx="540" cy="1089" r="64" fill="#FFFFFF" opacity=".92"/><path d="M522,1060 L522,1118 L572,1089Z" fill="#B3122E"/></g>`;
  s += `<text class="lbl" x="540" y="1400" text-anchor="middle" font-size="44" fill="#FFFFFF">YouTube'da <tspan fill="#FFE45C">şimdi izlenebilir!</tspan></text>`;
  // cat + CTA + clear link-sticker slot
  s += `<g transform="translate(860,1480) scale(.5)">${catSit('ec')}</g>`;
  s += `<g transform="rotate(-1 480 1560)"><rect x="110" y="1500" width="740" height="120" rx="60" fill="#FFFFFF" stroke="#1A0208" stroke-width="8"/><text class="lbl" x="480" y="1578" text-anchor="middle" font-size="50" fill="#B3122E">İZLEMEK İÇİN TIKLA 👆</text></g>`;
  s += `<g id="linkSlot" opacity="0"></g>`; // intentionally empty — place Instagram's own Link sticker here
  s += `<text class="lbl" x="540" y="1740" text-anchor="middle" font-size="30" fill="#FFFFFF" letter-spacing="1" opacity=".85">(ya da YouTube'da ara: <tspan fill="#FFE45C">Mikro Dünya</tspan>)</text>`;
  s += `<text class="lbl" x="540" y="1830" text-anchor="middle" font-size="34" fill="#FFFFFF" letter-spacing="3">MİKRO DÜNYA</text>`;
  A(s);
  show('#ec-eyesO', 0); hide('#ec-eyesC', 0);
})();
