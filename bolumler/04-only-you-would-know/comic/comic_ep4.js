/* Part 4 — "Only You Would Know". Main = bust("biz") lip "me"; her = "sevgili" (the red-haired partner from Part 1), lip "her".
 * In the last panel her eyes turn violet: the twin speaks through her. */
(function () {
  const L = Comic.lib, { INK, G, pth, line, rect, dots, lin, nid, head, bust, hand, speedLines, burst, city, rainOver } = L;
  const BLUE = "#3fa8ff", VIOLET = "#b05cff", WARM = "#ffb86b";
  L.CH.sevgiliX = Object.assign({}, L.CH.sevgili, { iris: "#b05cff" });
  const me = (expr, t, o = {}) => bust("biz", "darktee", expr, Object.assign({ t, wet: true, lip: "me" }, o));
  const her = (expr, t, o = {}) => bust(o.x ? "sevgiliX" : "sevgili", "coat", expr, Object.assign({ t, lip: "her" }, o));
  const tint = (col, op, x = 0, w = 1080, y = 0, h = 1920) => rect(x, y, w, h, col, 0, `opacity="${op}"`);
  const tears = (t) => G(t, line("M -54,24 Q -60,60 -54,96", 7, "#8fd0ff") + line("M 54,24 Q 60,60 54,96", 7, "#8fd0ff"));
  const ghost = (sc = 1) => `<g opacity="0.5">${head("biz", "creepy", { lip: "x", t: `scale(${sc})` })}</g>`;

  function clock(rand, hour, label) {
    let s = rect(0, 0, 1080, 1920, "#0e1438") + speedLines(rand, 540, 900, "#18205a", 60);
    s += `<circle cx="540" cy="900" r="380" fill="#f4efe0" stroke="${INK}" stroke-width="16"/>`;
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += line(`M ${540 + Math.sin(a) * 320},${900 - Math.cos(a) * 320} L ${540 + Math.sin(a) * 360},${900 - Math.cos(a) * 360}`, i % 3 ? 8 : 16); }
    const ha = hour / 12 * 2 * Math.PI;
    s += line(`M 540,900 L ${540 + Math.sin(ha) * 200},${900 - Math.cos(ha) * 200}`, 24) + line("M 540,900 L 540,600", 12, "#e83b2e") + `<circle cx="540" cy="900" r="26" fill="${INK}"/>`;
    return s + `<text x="540" y="1500" text-anchor="middle" font-family="Bangers" font-size="130" fill="#ffd84a" stroke="${INK}" stroke-width="10" paint-order="stroke">${label}</text>`;
  }
  function cell(x, y, w, h, inner, bg) {
    const c = nid("cell");
    return `<defs><clipPath id="${c}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${c})">${rect(x, y, w, h, bg)}${inner}</g>` + rect(x, y, w, h, "none", 12, 'fill="none"');
  }

  const P = {
    sixHours(rand) { return clock(rand, 6, "6 HOURS LEFT"); },
    noMirrors(rand) {
      let s = rect(0, 0, 1080, 1920, "#141a3e") + dots(0, 0, 1080, 1920, 0.08, true);
      const icon = (x, y, inner) => G(`translate(${x} ${y})`, `<circle cx="0" cy="0" r="170" fill="#f4efe0" stroke="${INK}" stroke-width="14"/>` + inner + line("M -120,-120 L 120,120", 28, "#e83b2e"));
      s += icon(300, 760, pth("M -70,-100 C -70,-150 70,-150 70,-100 L 70,100 L -70,100 Z", "#9cc6e6", 8));                                           // ayna
      s += icon(780, 760, rect(-90, -90, 180, 180, "#bfe3ff", 8) + line("M 0,-90 L 0,90", 8) + line("M -90,0 L 90,0", 8));                         // pencere
      s += icon(540, 1240, `<ellipse cx="0" cy="40" rx="110" ry="50" fill="#5a8ad0" stroke="${INK}" stroke-width="8"/>` + G("translate(0 20) scale(0.28)", head("biz", "neutral", { lip: "x" })));
      return s;
    },
    easy(rand) {
      let s = street(rand) + tint("#0a0f2a", 0.2);
      s += me("calm", "translate(540 1150) scale(1.15)", { light: "right", e: { braise: 1 } });
      return s + rainOver(0.6);
    },
    wrong(rand) {
      let s = rect(0, 0, 1080, 1920, "#e83b2e") + rect(0, 0, 1080, 1920, `url(#${L.P().dotsBig})`, 0, 'opacity="0.18"');
      s += burst(540, 900, 320, 600, 16, "#16121c", 10) + burst(540, 900, 220, 420, 14, "#ffd84a", 8);
      return s + `<text x="540" y="990" text-anchor="middle" font-family="Bangers" font-size="280" fill="#ffffff" stroke="${INK}" stroke-width="16" paint-order="stroke" transform="rotate(-8 540 900)">WRONG.</text>`;
    },
    glassGrid(rand) {
      // dört kare: araba camı, su birikintisi, dükkân kapısı, ekran — hepsinde sırıtan yansıma
      let s = rect(0, 0, 1080, 1920, "#16121c");
      s += cell(30, 30, 495, 915, rect(80, 260, 400, 300, "#3a5a8a", 8) + pth("M 60,560 L 500,560 L 520,760 L 40,760 Z", "#c8303a", 8) + G("translate(280 410) scale(0.62)", ghost()) + `<circle cx="140" cy="780" r="60" fill="${INK}"/><circle cx="420" cy="780" r="60" fill="${INK}"/>`, "#1d2550");
      s += cell(555, 30, 495, 915, `<ellipse cx="802" cy="560" rx="220" ry="130" fill="#2d5a9a" stroke="${INK}" stroke-width="8"/>` + G("translate(802 560) scale(0.55 0.36)", ghost()), "#10142c");
      s += cell(30, 975, 495, 915, rect(110, 1050, 340, 780, "#7aa0c8", 10) + rect(130, 1070, 300, 740, "#a8c6e4", 0) + G("translate(280 1400) scale(0.7)", ghost()) + line("M 400,1420 L 400,1500", 14, "#e5b54a"), "#2a2240");
      s += cell(555, 975, 495, 915, rect(640, 1060, 330, 700, "#1a1c24", 10, 'rx="40"') + rect(660, 1090, 290, 640, "#0a0b12", 0, 'rx="24"') + G("translate(805 1400) scale(0.6)", ghost()), "#141a3e");
      for (const [x, y, tx] of [[60, 845, "CAR WINDOWS"], [585, 845, "PUDDLES"], [60, 1790, "SHOP DOORS"], [585, 1790, "EVERY SCREEN"]]) s += rect(x, y, tx.length * 26 + 30, 70, "#ffd84a", 5) + `<text x="${x + 15}" y="${y + 54}" font-family="Bangers" font-size="52" fill="${INK}">${tx}</text>`;
      return s + rainOver(0.4);
    },
    eyesDown(rand) {
      let s = street(rand) + tint("#0a0f2a", 0.25);
      s += me("tired", "translate(540 1150) scale(1.15) rotate(6)", { light: "right", e: { look: [0, 10], lid: 0.6 } });
      return s + rainOver(0.8);
    },
    herArrives(rand) {
      let s = street(rand) + `<path d="M 540,520 L 260,1500 L 820,1500 Z" fill="${WARM}" opacity="0.22"/>`;
      s += her("kind", "translate(540 1180) scale(0.9)", { light: "left" });
      return s + tint(WARM, 0.06) + rainOver(0.6);
    },
    herTalk(rand) {
      let s = rect(0, 0, 1080, 1920, "#2a1e3e") + `<circle cx="540" cy="760" r="520" fill="${WARM}" opacity="0.16"/>` + dots(0, 0, 1080, 1920, 0.08, true);
      s += her("talk", "translate(540 1120) scale(1.5)", { light: "left" });
      return s + rainOver(0.4);
    },
    herSerious(rand) {
      let s = rect(0, 0, 1080, 1920, "#24203e") + speedLines(rand, 540, 960, "#302a52", 50);
      s += her("suspicious", "translate(540 1120) scale(1.55)", { light: "left", e: { lid: 0.3 } });
      return s;
    },
    flashback(rand) {
      // tanıştığınız gece: sepya anı, havai fişekler
      let s = rect(0, 0, 1080, 1920, "#3a2a1e") + dots(0, 0, 1080, 1920, 0.12, true);
      for (const [x, y, c] of [[260, 420, "#ffd84a"], [800, 340, "#ff9ac0"], [560, 600, "#ffffff"]]) for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; s += line(`M ${x + Math.cos(a) * 30},${y + Math.sin(a) * 30} L ${x + Math.cos(a) * 120},${y + Math.sin(a) * 120}`, 6, c); }
      s += rect(140, 1380, 800, 50, "#6a4a30", 7) + rect(180, 1430, 30, 200, "#6a4a30", 5) + rect(870, 1430, 30, 200, "#6a4a30", 5);
      s += bust("biz", "hoodie", "smile", { t: "translate(380 1150) scale(0.75)", lip: "x", e: { look: [12, 0] } }) + bust("sevgili", "cream", "smile", { t: "translate(720 1170) scale(0.72)", lip: "x", e: { look: [-12, 0] } });
      s += tint("#d9a066", 0.28) + rect(30, 30, 1020, 1860, "none", 14, 'fill="none" stroke="#f4e3c8"');
      return s + `<text x="540" y="1760" text-anchor="middle" font-family="Bangers" font-size="70" fill="#f4e3c8" letter-spacing="6">THE NIGHT YOU MET</text>`;
    },
    herCry(rand) {
      let s = rect(0, 0, 1080, 1920, "#2e1f3c") + `<circle cx="540" cy="780" r="520" fill="${WARM}" opacity="0.18"/>`;
      s += her("relief", "translate(540 1120) scale(1.55)", { light: "left" }) + tears("translate(540 1120) scale(1.55)");
      return s + rainOver(0.3);
    },
    hug(rand) {
      let s = rect(0, 0, 1080, 1920, "#33223e") + `<circle cx="540" cy="900" r="560" fill="${WARM}" opacity="0.2"/>` + dots(0, 0, 1080, 1920, 0.06, true);
      s += me("relief", "translate(380 1080) scale(1.0)", { light: "right", e: { look: [10, 0] } });
      s += her("relief", "translate(700 1140) scale(0.95) rotate(-4)", { light: "left" }) + tears("translate(700 1140) scale(0.95) rotate(-4)");
      for (const [x, y] of [[180, 520], [900, 480], [540, 360]]) s += pth(`M ${x},${y + 30} C ${x - 60},${y - 20} ${x - 20},${y - 70} ${x},${y - 30} C ${x + 20},${y - 70} ${x + 60},${y - 20} ${x},${y + 30} Z`, "#ff6b8a", 5);
      return s;
    },
    hands(rand) {
      let s = rect(0, 0, 1080, 1920, "#2a2040") + `<circle cx="540" cy="960" r="480" fill="${WARM}" opacity="0.18"/>`;
      s += pth("M -40,1020 L 430,980 L 440,1110 L -40,1150 Z", "#2a2c36", 8);                        // senin kolun (soldan)
      s += pth("M 1120,960 L 650,930 L 640,1060 L 1120,1090 Z", "#d6c3a0", 8);                       // onun kolu (sağdan)
      s += G("translate(500 1030) scale(2.3) rotate(90)", hand("open", L.CH.biz.skin));
      s += G("translate(590 1000) scale(2.2) rotate(-90)", hand("grab", L.CH.sevgili.skin));
      s += pth("M 540,700 C 470,630 520,570 540,620 C 560,570 610,630 540,700 Z", "#ff6b8a", 6);
      return s;
    },
    comeOn(rand) {
      let s = street(rand) + tint("#0a0f2a", 0.3);
      s += her("talk", "translate(560 1120) scale(1.3) rotate(4)", { light: "left", e: { look: [-12, 0] } });
      s += pth("M 0,1500 C 200,1440 340,1420 420,1400 L 440,1500 C 340,1520 200,1580 0,1640 Z", "#d6c3a0", 7) + G("translate(80 1560) scale(1.6) rotate(-100)", hand("grab", L.CH.sevgili.skin));
      return s + rainOver(0.7);
    },
    oldBuilding(rand) {
      let s = rect(0, 0, 1080, 1920, "#0b0e22") + dots(0, 0, 1080, 1920, 0.08, true);
      s += pth("M 140,1700 L 140,420 L 540,260 L 940,420 L 940,1700 Z", "#262a40", 8);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
        const x = 230 + c * 230, y = 520 + r * 260;
        s += rect(x, y, 150, 180, rand() < 0.3 ? "#3a3e5a" : "#11131f", 6);
        if (rand() < 0.5) s += line(`M ${x - 10},${y + 40} L ${x + 160},${y + 120}`, 14, "#6a4a30") + line(`M ${x - 10},${y + 130} L ${x + 160},${y + 60}`, 14, "#6a4a30");
      }
      s += rect(450, 1440, 180, 260, "#140c08", 7) + rect(0, 1700, 1080, 220, "#10142c");
      s += bust("biz", "darktee", "scared", { t: "translate(430 1740) scale(0.26)", lip: "x" }) + bust("sevgili", "coat", "neutral", { t: "translate(560 1730) scale(0.26)", lip: "x" });
      return s + rainOver(1);
    },
    hallway(rand) {
      let s = rect(0, 0, 1080, 1920, "#07080f");
      for (let k = 0; k < 7; k++) { const m = k * 70; s += pth(`M ${m},${m * 1.4} L ${1080 - m},${m * 1.4} L ${1080 - m},${1920 - m * 1.2} L ${m},${1920 - m * 1.2} Z`, k % 2 ? "#141624" : "#0f101c", 5); }
      s += rect(450, 820, 180, 300, "#030306", 6) + line("M 300,1500 L 520,1100", 4, "#2a2c40") + line("M 780,1500 L 560,1100", 4, "#2a2c40");
      s += `<path d="M 540,1140 L 300,1920 L 780,1920 Z" fill="#ffe9a8" opacity="0.08"/>`;
      return s;
    },
    darkRoom(rand) {
      let s = rect(0, 0, 1080, 1920, "#040408");
      s += pth("M 300,1700 L 300,400 L 780,400 L 780,1700 Z", "#0a0a12", 8) + pth("M 300,400 L 120,320 L 120,1780 L 300,1700 Z", "#3a2a22", 8);
      s += `<text x="540" y="980" text-anchor="middle" font-family="Bangers" font-size="120" fill="#2a2c40" letter-spacing="30">. . .</text>`;
      return s;
    },
    lightsOn(rand) {
      let s = rect(0, 0, 1080, 1920, "#fff8dc") + speedLines(rand, 540, 400, "#ffe9a0", 60);
      s += line("M 540,0 L 540,260", 10) + pth("M 440,260 L 640,260 L 600,340 L 480,340 Z", "#3a3a44", 7) + `<ellipse cx="540" cy="390" rx="70" ry="60" fill="#ffffff" stroke="${INK}" stroke-width="7"/>`;
      return s + `<text x="540" y="900" text-anchor="middle" font-family="Bangers" font-size="220" fill="#ffd84a" stroke="${INK}" stroke-width="14" paint-order="stroke" transform="rotate(-6 540 840)">CLICK!</text>`;
    },
    mirrorRoom(rand) {
      // her duvar ayna: her birinde senin yüzün
      let s = rect(0, 0, 1080, 1920, "#1a1c2e");
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
        const x = 40 + c * 340, y = 60 + r * 450;
        s += rect(x, y, 320, 420, "#3a4a7a", 8) + rect(x + 14, y + 14, 292, 392, "#6a8ac0", 0);
        s += G(`translate(${x + 160} ${y + 230}) scale(0.5)`, head("biz", (r + c) % 3 === 0 ? "creepy" : "scared", { lip: "x" }));
        s += line(`M ${x + 40},${y + 60} L ${x + 120},${y + 30}`, 6, "#ffffff", 'opacity="0.5"');
      }
      return s + tint(VIOLET, 0.08);
    },
    meShock(rand) {
      let s = rect(0, 0, 1080, 1920, "#1b1838") + speedLines(rand, 540, 960, "#2a2556", 70);
      s += me("terrified", "translate(540 1120) scale(1.6)", { light: "right" });
      for (const x of [140, 940]) s += rect(x - 90, 300, 180, 1300, "#6a8ac0", 8);
      return s;
    },
    doorLock(rand) {
      let s = rect(0, 0, 1080, 1920, "#2a1f1c") + rect(240, 0, 600, 1920, "#5a3c2c", 10) + dots(240, 0, 600, 1920, 0.15);
      s += rect(560, 820, 200, 300, "#c9a24a", 8) + `<circle cx="660" cy="920" r="30" fill="${INK}"/>` + rect(645, 940, 30, 90, INK);
      s += G("translate(660 1000) scale(1.8) rotate(-30)", hand("grab", L.CH.sevgili.skin));
      return s + `<text x="380" y="620" text-anchor="middle" font-family="Bangers" font-size="190" fill="#ffd84a" stroke="${INK}" stroke-width="12" paint-order="stroke" transform="rotate(-8 380 620)">CLICK.</text>`;
    },
    herTurn(rand) {
      let s = rect(0, 0, 1080, 1920, "#1c1430") + rect(0, 0, 1080, 1920, "#6a8ac0", 0, 'opacity="0.12"');
      s += her("neutral", "translate(540 1120) scale(1.55)", { light: "left", e: { lid: 0.4 } });
      return s;
    },
    herPossessed(rand) {
      let s = rect(0, 0, 1080, 1920, "#170a2a") + burst(540, 900, 420, 820, 16, "#2a1248", 8);
      s += G("translate(540 1000) scale(2.8)", head("sevgiliX", "creepy", { lip: "her", light: "left" }));
      s += G("translate(540 1000) scale(2.8)", `<circle cx="-50" cy="-3" r="22" fill="${VIOLET}" opacity="0.35"/><circle cx="50" cy="-3" r="22" fill="${VIOLET}" opacity="0.35"/>`);
      return s + tint(VIOLET, 0.12);
    },
  };

  function street(rand) {
    const sky = nid("sky");
    let s = `<defs>${lin(sky, [[0, "#070b1f"], [0.55, "#1a2550"], [1, "#2b2260"]])}</defs>` + rect(0, 0, 1080, 1920, `url(#${sky})`) + dots(0, 0, 1080, 1100, 0.07, true);
    for (const side of [-1, 1]) for (let k = 0; k < 5; k++) {
      const xIn = 540 + side * (120 + k * 70), xOut = 540 + side * (230 + k * 170), top = 520 - k * 150 - rand() * 80, bot = 1180 + k * 40;
      s += pth(`M ${xIn},${bot - 60} L ${xOut},${bot} L ${xOut},${top - 60} L ${xIn},${top}`, side < 0 ? "#1b2546" : "#24204a", 6);
      for (let r = 0; r < 7; r++) for (let q = 0; q < 2; q++) if (rand() < 0.4) { const wx = xIn + (xOut - xIn) * (.25 + q * .4), wy = top + (bot - top) * (r + .3) / 8; s += rect(Math.min(wx, wx + side * 30), wy, 30, 34, side < 0 ? "#7fd0ff" : "#d6a6ff", 3); }
    }
    s += pth("M 470,1120 L 610,1120 L 1300,1920 L -220,1920 Z", "#10142c", 7);
    for (let i = 0; i < 9; i++) s += line(`M ${260 + rand() * 260},${1260 + i * 72} l ${120 + rand() * 220},0`, 5, i % 2 ? "#9fd4ff" : "#d6b0ff", 'opacity="0.45"');
    return s;
  }
  Object.assign(L.PANELS, P);
})();
