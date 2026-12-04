/* Part 6 (season finale) — "Still Smiling". Main = bust("biz") lip "me"; twin = hoodie, lip "twin";
 * mother = "anne" lip "mom"; the reflection in the bathroom = same face, lip "refl". */
(function () {
  const L = Comic.lib, { INK, G, pth, line, rect, dots, lin, nid, head, bust, hand, speedLines, burst } = L;
  const VIOLET = "#b05cff", CYAN = "#5fe0ff", BLUE = "#3fa8ff", GOLD = "#ffcf7a";
  const me = (expr, t, o = {}) => bust("biz", o.kind || "darktee", expr, Object.assign({ t, lip: "me" }, o));
  const twin = (expr, t, o = {}) => bust("biz", "hoodie", expr, Object.assign({ t, lip: "twin" }, o));
  const tint = (col, op, x = 0, w = 1080, y = 0, h = 1920) => rect(x, y, w, h, col, 0, `opacity="${op}"`);
  const scars = line("M -86,22 Q -50,40 -16,24", 6, "#7a4a86") + line("M 16,24 Q 50,40 86,22", 6, "#7a4a86") + line("M 62,52 L 96,90", 5, "#c0394d") + line("M 70,48 L 104,84", 3, "#c0394d");
  const cracks = (op = 1, col = "#e8f8ff") => `<g opacity="${op}">` + line("M 540,0 L 500,420 L 600,700 L 520,1000 L 640,1400 L 580,1920", 7, col) + line("M 500,420 L 200,520", 6, col) + line("M 600,700 L 900,620", 6, col) + line("M 520,1000 L 240,1200", 6, col) + line("M 640,1400 L 940,1520", 6, col) + line("M 0,800 L 300,900 L 520,1000", 5, col) + line("M 1080,1100 L 800,1180 L 640,1400", 5, col) + `</g>`;

  function mirrorGrid(rand, cols, rows, expr, two) {
    let s = rect(0, 0, 1080, 1920, "#120c28");
    const w = 1080 / cols, h = 1920 / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = c * w, y = r * h;
      s += rect(x + w * .05, y + h * .04, w * .9, h * .92, "#4a4a96", Math.max(2, 8 * w / 360)) ;
      const sc = Math.min(w, h * .75) / 560;
      if (two) s += G(`translate(${x + w * .3} ${y + h * .55}) scale(${sc})`, head("biz", expr, { lip: "x" })) + G(`translate(${x + w * .7} ${y + h * .55}) scale(${sc})`, head("biz", expr, { lip: "x" }));
      else s += G(`translate(${x + w / 2} ${y + h * .55}) scale(${sc * 1.4})`, head("biz", expr, { lip: "x" }));
    }
    return s + tint(VIOLET, 0.12);
  }
  function bedroom() {
    let s = rect(0, 0, 1080, 1920, "#e2d2e6") + dots(0, 0, 1080, 1920, 0.06);
    s += rect(560, 220, 420, 620, "#fff4d6", 8) + line("M 770,220 L 770,840", 8) + line("M 560,530 L 980,530", 8);
    s += `<path d="M 560,840 L 980,840 L 1080,1500 L 300,1500 Z" fill="${GOLD}" opacity="0.32"/>`;
    return s + rect(0, 1240, 1080, 680, "#c4b0d0");
  }
  function kitchen() {
    let s = rect(0, 0, 1080, 1920, "#efe2cc") + dots(0, 0, 1080, 1920, 0.06) + rect(0, 0, 1080, 340, "#ddcdb2") + line("M 0,340 L 1080,340", 6);
    for (let i = 0; i < 4; i++) s += rect(40 + i * 250, 50, 220, 260, "#f5ecdc", 6) + `<circle cx="${220 + i * 250}" cy="180" r="10" fill="${INK}"/>`;
    return s + tint(GOLD, 0.12);
  }
  function bathroom(rand, cold) {
    let s = rect(0, 0, 1080, 1920, cold ? "#a9b6c4" : "#d6e2ea");
    for (let y = 0; y < 1920; y += 120) s += line(`M 0,${y} L 1080,${y}`, 3, "#8a98a8");
    for (let x = 0; x < 1080; x += 120) s += line(`M ${x},0 L ${x},1920`, 3, "#8a98a8");
    return s;
  }
  // banyo aynası: solda sen (ön planda, arkadan değil yan), sağda yansıman — ayna gibi simetrik
  function mirrorScene(rand, meExpr, reflExpr, meArm, reflArm, cold) {
    let s = bathroom(rand, cold) + rect(540, 0, 540, 1920, "#1d2a3e", 0, 'opacity="0.0"');
    s += rect(560, 260, 470, 1180, "#8fb0c8", 10) + rect(576, 276, 438, 1148, cold ? "#5a7a96" : "#b8d4e6", 0);
    const c = nid("mr");
    s += `<defs><clipPath id="${c}"><rect x="576" y="276" width="438" height="1148"/></clipPath></defs><g clip-path="url(#${c})">`;
    s += bust("biz", "darktee", reflExpr, { t: "translate(800 980) scale(0.82)", lip: "refl", light: "left", e: { look: [-12, 0] } });
    if (reflArm) s += G("translate(800 980) scale(0.82)", pth("M 150,300 C 210,160 240,0 250,-200 L 330,-196 C 330,20 300,200 240,360 Z", "#2a2c36", 7) + G("translate(290 -250) scale(1.25)", hand("open", L.CH.biz.skin)));
    s += line("M 610,330 L 760,300", 8, "#ffffff", 'opacity="0.4"') + (cold ? tint(CYAN, 0.12) : "") + `</g>`;
    s += me(meExpr, "translate(280 1000) scale(0.82)", { light: "right", e: { look: [12, 0] } });
    if (meArm) s += G("translate(280 1000) scale(0.82)", pth("M -150,300 C -210,160 -240,0 -250,-200 L -330,-196 C -330,20 -300,200 -240,360 Z", "#2a2c36", 7) + G("translate(-290 -250) scale(1.25)", hand("open", L.CH.biz.skin)));
    s += pth("M -20,1500 L 1100,1500 L 1100,1940 L -20,1940 Z", "#eef2f6", 8) + `<ellipse cx="800" cy="1560" rx="200" ry="40" fill="#c9d4de" stroke="${INK}" stroke-width="6"/>` + line("M 800,1470 L 800,1530", 14);
    return s;
  }

  const P = {
    twoEach(r) { return mirrorGrid(r, 2, 3, "scared", true); },
    hundred(r) { return mirrorGrid(r, 5, 9, "scared", true); },
    thousand(r) { return mirrorGrid(r, 10, 18, "terrified", false); },
    screaming(r) { return mirrorGrid(r, 4, 7, "scream", false) + tint("#e83b2e", 0.1); },
    twinRealize(rand) {
      let s = rect(0, 0, 1080, 1920, "#2a0c2e") + speedLines(rand, 540, 960, "#3e1244", 70);
      s += twin("terrified", "translate(540 1100) scale(1.6)", { light: "left" });
      return s + tint(VIOLET, 0.12);
    },
    twinNo(rand) {
      let s = rect(0, 0, 1080, 1920, "#3a0a24") + burst(540, 920, 440, 860, 16, "#5a0c30", 8);
      s += head("biz", "shout", { t: "translate(540 1000) scale(3.0)", lip: "twin", light: "left" });
      return s + tint(VIOLET, 0.1);
    },
    cracking(rand) {
      let s = rect(0, 0, 1080, 1920, "#0a0e20") + rect(80, 140, 920, 1640, "#3a4a7a", 12) + rect(96, 156, 888, 1608, "#6a8ac0", 0);
      s += cracks(1, "#ffffff");
      return s + `<text x="540" y="1700" text-anchor="middle" font-family="Bangers" font-size="170" fill="#ffd84a" stroke="${INK}" stroke-width="12" paint-order="stroke" transform="rotate(-6 540 1700)">KRRRK!</text>`;
    },
    tomorrowHope(rand) {
      let s = rect(0, 0, 1080, 1920, "#06101c") + dots(0, 0, 1080, 1920, 0.1, true);
      s += G("translate(540 1120) scale(1.4)", bust("biz", "hoodie", "relief", { lip: "x", light: "left" }) + scars);
      s += G("translate(250 820) scale(2)", hand("open", L.CH.biz.skin)) + G("translate(830 800) scale(2)", hand("open", L.CH.biz.skin));
      return s + tint(CYAN, 0.2) + cracks(0.9);
    },
    grabArm(rand) {
      let s = rect(0, 0, 1080, 1920, "#141030") + speedLines(rand, 540, 960, "#221a4a", 70);
      s += pth("M 1120,820 C 860,860 600,900 300,980 L 340,1180 C 620,1100 880,1060 1120,1040 Z", "#2e3240", 9) + line("M 360,1000 L 1120,880", 4, "#4a5068");   // ikizin kapüşonlu kolu
      s += G("translate(420 1040) scale(2.6) rotate(-10)", hand("grab", L.CH.biz.skin)) + pth("M -40,1300 L 300,1120 L 380,1260 L -40,1480 Z", "#2a2c36", 8);
      return s;
    },
    pullIn(rand) {
      // ikiz camın içine çekiliyor: gövdesinin yarısı aynada dalgalanıyor
      let s = rect(0, 0, 1080, 1920, "#0c0a22") + rect(520, 120, 520, 1680, "#3a4a7a", 12);
      const c = nid("pl");
      s += `<defs><clipPath id="${c}"><rect x="536" y="136" width="488" height="1648"/></clipPath></defs>`;
      s += rect(536, 136, 488, 1648, "#6a8ac0", 0);
      s += twin("scream", "translate(700 1080) scale(1.05) rotate(-8)", { light: "left" });
      s += `<g clip-path="url(#${c})">${rect(536, 136, 488, 1648, CYAN, 0, 'opacity="0.35"')}`;
      for (let i = 0; i < 7; i++) s += `<ellipse cx="760" cy="1000" rx="${80 + i * 70}" ry="${160 + i * 110}" fill="none" stroke="#e8f8ff" stroke-width="5" opacity="${0.7 - i * 0.08}"/>`;
      s += `</g>` + me("shout", "translate(260 1180) scale(1.0) rotate(6)", { light: "right" });
      return s;
    },
    crash(rand) {
      let s = rect(0, 0, 1080, 1920, "#ffffff") + burst(540, 900, 320, 640, 16, "#16121c", 10) + burst(540, 900, 220, 460, 14, "#ffd84a", 8);
      for (let i = 0; i < 26; i++) { const a = rand() * Math.PI * 2, d = 500 + rand() * 500, x = 540 + Math.cos(a) * d, y = 900 + Math.sin(a) * d * 1.3; s += pth(`M ${x},${y} l ${30 + rand() * 50},${-20 - rand() * 40} l ${10 + rand() * 30},${50 + rand() * 50} Z`, "#bfe3ff", 5); }
      return s + `<text x="540" y="1000" text-anchor="middle" font-family="Bangers" font-size="280" fill="#ffffff" stroke="${INK}" stroke-width="16" paint-order="stroke" transform="rotate(-8 540 900)">CRASH!</text>`;
    },
    darkness() { return rect(0, 0, 1080, 1920, "#000000"); },
    wakeBed(rand) {
      let s = bedroom() + pth("M 40,1180 L 1040,1180 L 1040,1700 L 40,1700 Z", "#f4ecf6", 8) + pth("M 80,1060 L 440,1060 L 452,1220 L 68,1220 Z", "#ffffff", 7);
      s += me("calm", "translate(300 1060) scale(0.72)") + pth("M 40,1330 C 320,1270 720,1290 1040,1330 L 1040,1720 L 40,1720 Z", "#c0a6d0", 8) + dots(40, 1330, 1000, 390, 0.12);
      return s;
    },
    momSmile(rand) {
      let s = kitchen() + `<circle cx="540" cy="820" r="520" fill="${GOLD}" opacity="0.2"/>`;
      s += bust("anne", "apron", "kind", { t: "translate(540 1120) scale(1.45)", lip: "mom" });
      return s;
    },
    family(rand) {
      // Part 1'deki "yabancı" sahnesinin tersi: herkes gülümsüyor
      let s = kitchen() + rect(380, 120, 320, 200, "#fff8e8", 6);
      s += bust("nine", "cardigan", "smile", { t: "translate(240 1000) scale(0.52)" }) + bust("babaK", "flannel", "smile", { t: "translate(540 960) scale(0.62)" }) + bust("anne", "apron", "kind", { t: "translate(840 1000) scale(0.56)", lip: "x" });
      s += pth("M -40,1280 L 1120,1250 L 1120,1940 L -40,1940 Z", "#a07c5e", 8) + dots(0, 1250, 1080, 690, 0.16);
      s += bust("sevgili", "cream", "smile", { t: "translate(280 1460) scale(0.7)" }) + bust("cocuk", "tee", "smile", { t: "translate(800 1500) scale(0.5)" });
      for (const [x, y] of [[160, 560], [920, 520], [540, 420]]) s += pth(`M ${x},${y + 30} C ${x - 60},${y - 20} ${x - 20},${y - 70} ${x},${y - 30} C ${x + 20},${y - 70} ${x + 60},${y - 20} ${x},${y + 30} Z`, "#ff6b8a", 5);
      return s;
    },
    meRelief(rand) {
      let s = kitchen() + `<circle cx="540" cy="860" r="520" fill="${GOLD}" opacity="0.22"/>`;
      s += me("relief", "translate(540 1120) scale(1.55)", { light: "right" });
      return s;
    },
    bathroomIn(rand) { return mirrorScene(rand, "calm", "calm", false, false, false); },
    raiseHand(rand) { return mirrorScene(rand, "calm", "calm", true, true, false); },
    smileBoth(rand) { return mirrorScene(rand, "smile", "smile", false, false, false); },
    reflNoSmile(rand) { return mirrorScene(rand, "smile", "neutral", false, false, true); },
    reflLifts(rand) { return mirrorScene(rand, "scared", "neutral", false, true, true); },
    knock(rand) {
      let s = rect(0, 0, 1080, 1920, "#5a7a96") + tint(CYAN, 0.14);
      s += bust("biz", "darktee", "neutral", { t: "translate(540 1200) scale(1.4)", lip: "refl", light: "left", e: { lid: 0.4 } });
      s += G("translate(540 700) scale(3.2)", hand("grab", L.CH.biz.skin));
      for (let i = 0; i < 4; i++) s += `<ellipse cx="540" cy="700" rx="${160 + i * 90}" ry="${120 + i * 70}" fill="none" stroke="#e8f8ff" stroke-width="6" opacity="${0.6 - i * 0.12}"/>`;
      for (const [x, y, r] of [[200, 1000, -10], [880, 1060, 8]]) s += `<text x="${x}" y="${y}" text-anchor="middle" font-family="Bangers" font-size="120" fill="#ffffff" stroke="${INK}" stroke-width="8" paint-order="stroke" transform="rotate(${r} ${x} ${y})">KNOCK</text>`;
      return s;
    },
    reflSpeak(rand) {
      let s = rect(0, 0, 1080, 1920, "#0e1a2a") + rect(60, 160, 960, 1600, "#3a5a78", 12);
      const c = nid("rs");
      s += `<defs><clipPath id="${c}"><rect x="72" y="172" width="936" height="1576"/></clipPath></defs><g clip-path="url(#${c})">${rect(72, 172, 936, 1576, "#4a6a8a")}`;
      s += head("biz", "neutral", { t: "translate(540 1000) scale(2.9)", lip: "refl", light: "left", e: { lid: 0.42, bi: 8, bo: -6 } }) + tint(CYAN, 0.14) + `</g>`;
      return s;
    },
    reflGrin(rand) {
      let s = rect(0, 0, 1080, 1920, "#0e1a2a") + rect(60, 160, 960, 1600, "#3a5a78", 12);
      const c = nid("rg");
      s += `<defs><clipPath id="${c}"><rect x="72" y="172" width="936" height="1576"/></clipPath></defs><g clip-path="url(#${c})">${rect(72, 172, 936, 1576, "#4a6a8a")}`;
      s += head("biz", "creepy", { t: "translate(540 1000) scale(2.9)", lip: "x", light: "left" }) + tint(CYAN, 0.14) + tint(VIOLET, 0.08) + `</g>`;
      return s;
    },
    coverMirror(rand) {
      // kapak: çatlak aynada korkmuş yüz (finali ele vermez)
      let s = rect(0, 0, 1080, 1920, "#0a0e20") + rect(80, 140, 920, 1640, "#3a4a7a", 12) + rect(96, 156, 888, 1608, "#6a8ac0", 0);
      s += head("biz", "scared", { t: "translate(540 760) scale(2.3)", lip: "x", light: "left" }) + tint(CYAN, 0.12);
      return s + cracks(1, "#ffffff");
    },
    coverDuel(rand) {
      // kapak: çatlağın iki yanında yüz yüze iki aynı adam
      const l = nid("cl"), r = nid("cr");
      let s = `<defs><clipPath id="${l}"><path d="M 0,0 L 560,0 L 500,520 L 590,900 L 510,1300 L 570,1920 L 0,1920 Z"/></clipPath><clipPath id="${r}"><path d="M 560,0 L 1080,0 L 1080,1920 L 570,1920 L 510,1300 L 590,900 L 500,520 Z"/></clipPath></defs>`;
      s += `<g clip-path="url(#${l})">${rect(0, 0, 1080, 1920, "#10265a")}${speedLines(rand, 300, 900, "#183476", 50)}${head("biz", "determined", { t: "translate(330 880) scale(2.2)", lip: "x", light: "right", e: { look: [16, 0] } })}${tint(BLUE, 0.14)}</g>`;
      s += `<g clip-path="url(#${r})">${rect(0, 0, 1080, 1920, "#2e1258")}${speedLines(rand, 780, 900, "#42207a", 50)}${head("biz", "creepy", { t: "translate(760 880) scale(2.2)", lip: "x", light: "left", e: { look: [-16, 0] } })}${tint(VIOLET, 0.16)}</g>`;
      s += line("M 560,0 L 500,520 L 590,900 L 510,1300 L 570,1920", 26, CYAN, 'opacity="0.5"') + line("M 560,0 L 500,520 L 590,900 L 510,1300 L 570,1920", 10, "#ffffff");
      s += line("M 500,520 L 380,600", 6, "#ffffff") + line("M 590,900 L 720,860", 6, "#ffffff") + line("M 510,1300 L 400,1380", 6, "#ffffff");
      for (let i = 0; i < 14; i++) { const x = 380 + rand() * 320, y = 300 + rand() * 1300; s += pth(`M ${x},${y} l ${18 + rand() * 30},${-14 - rand() * 20} l ${8 + rand() * 18},${30 + rand() * 30} Z`, "#dff6ff", 4); }
      return s;
    },
    theEnd(rand) {
      let s = rect(0, 0, 1080, 1920, "#0b0f2a") + speedLines(rand, 540, 860, "#151c44", 60) + dots(0, 0, 1080, 1920, 0.1, true);
      s += `<text x="540" y="760" text-anchor="middle" font-family="Bangers" font-size="96" fill="#ffffff" stroke="${INK}" stroke-width="8" paint-order="stroke" letter-spacing="4">WHAT IF YOU MET YOURSELF?</text>`;
      s += `<text x="540" y="1060" text-anchor="middle" font-family="Bangers" font-size="300" fill="#ffd84a" stroke="${INK}" stroke-width="16" paint-order="stroke" transform="rotate(-4 540 960)">THE END?</text>`;
      s += rect(300, 1200, 480, 100, "#16121c", 6) + `<text x="540" y="1272" text-anchor="middle" font-family="Bangers" font-size="64" fill="#ffd84a" letter-spacing="8">SEASON 1</text>`;
      return s + `<text x="540" y="1520" text-anchor="middle" font-family="Bangers" font-size="58" fill="#ffd84a" letter-spacing="10">MICROVERSE</text>`;
    },
  };
  Object.assign(L.PANELS, P);
})();
