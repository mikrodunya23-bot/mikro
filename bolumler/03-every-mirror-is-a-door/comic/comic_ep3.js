/* Part 3 — "Every Mirror Is a Door". Main = bust("biz") lip "me"; the real you from tomorrow, trapped
 * behind the glass = same bust with a tired face, bruised eyes and a scratch, lip "phone". */
(function () {
  const L = Comic.lib, { INK, G, pth, line, rect, dots, lin, nid, head, bust, hand, speedLines, burst, city, rainOver } = L;
  const BLUE = "#3fa8ff", VIOLET = "#b05cff", CYAN = "#5fe0ff";
  const me = (expr, t, o = {}) => bust("biz", o.kind || "darktee", expr, Object.assign({ t, wet: true, lip: "me" }, o));
  const tint = (col, op, x = 0, w = 1080, y = 0, h = 1920) => rect(x, y, w, h, col, 0, `opacity="${op}"`);
  // yarınki sen: yorgun yüz + göz altı morlukları + çizik
  const scars = line("M -86,22 Q -50,40 -16,24", 6, "#7a4a86") + line("M 16,24 Q 50,40 86,22", 6, "#7a4a86") + line("M 62,52 L 96,90", 5, "#c0394d") + line("M 70,48 L 104,84", 3, "#c0394d");
  const tomorrow = (expr, t, o = {}) => G(t, bust("biz", "hoodie", expr, Object.assign({ lip: "phone" }, o)) + scars);
  const tomorrowHead = (expr, t, o = {}) => G(t, head("biz", expr, Object.assign({ lip: "phone" }, o)) + scars);

  function street(rand) {
    const sky = nid("sky");
    let s = `<defs>${lin(sky, [[0, "#070b1f"], [0.55, "#1a2550"], [1, "#2b2260"]])}</defs>` + rect(0, 0, 1080, 1920, `url(#${sky})`) + dots(0, 0, 1080, 1100, 0.07, true);
    for (const side of [-1, 1]) for (let k = 0; k < 5; k++) {
      const xIn = 540 + side * (120 + k * 70), xOut = 540 + side * (230 + k * 170), top = 520 - k * 150 - rand() * 80, bot = 1180 + k * 40;
      s += pth(`M ${xIn},${bot - 60} L ${xOut},${bot} L ${xOut},${top - 60} L ${xIn},${top}`, side < 0 ? "#1b2546" : "#24204a", 6);
      for (let r = 0; r < 7; r++) for (let q = 0; q < 2; q++) if (rand() < 0.4) { const wx = xIn + (xOut - xIn) * (.25 + q * .4), wy = top + (bot - top) * (r + .3) / 8; s += rect(Math.min(wx, wx + side * 30), wy, 30, 34, side < 0 ? "#7fd0ff" : "#d6a6ff", 3); }
    }
    s += pth("M 470,1120 L 610,1120 L 1300,1920 L -220,1920 Z", "#10142c", 7) + `<path d="M 480,1180 L 600,1180 L 760,1920 L 320,1920 Z" fill="${BLUE}" opacity="0.16"/>`;
    for (let i = 0; i < 9; i++) s += line(`M ${260 + rand() * 260},${1260 + i * 72} l ${120 + rand() * 220},0`, 5, i % 2 ? "#9fd4ff" : "#d6b0ff", 'opacity="0.45"');
    for (const [x, c] of [[250, BLUE], [830, VIOLET]]) {
      const hx = x < 540 ? x + 120 : x - 120;
      s += line(`M ${x},1240 L ${x},560`, 12) + line(`M ${x},560 q ${x < 540 ? 60 : -60},-40 ${x < 540 ? 120 : -120},0`, 12);
      s += `<path d="M ${hx - 30},572 L ${hx + 30},572 L ${hx + 170},1240 L ${hx - 170},1240 Z" fill="${c}" opacity="0.13"/>` + pth(`M ${hx - 34},556 L ${hx + 34},556 L ${hx + 22},582 L ${hx - 22},582 Z`, "#fff3c4", 5);
    }
    return s + rect(0, 1040, 1080, 140, "#5a6aa0", 0, 'opacity="0.18"');
  }
  function phoneUI(screen, o = {}) {      // screen: "ring" | "dark"
    let s = rect(-250, -470, 500, 940, "#1a1c24", 9, 'rx="60"');
    if (screen === "ring") {
      s += rect(-222, -430, 444, 860, "#1d2a52", 5, 'rx="34"') + `<text x="0" y="-280" text-anchor="middle" font-family="Bangers" font-size="44" letter-spacing="4" fill="#a8b6d8">INCOMING CALL</text>` +
        `<text x="0" y="-140" text-anchor="middle" font-family="Bangers" font-size="150" fill="#ffffff" stroke="${INK}" stroke-width="6" paint-order="stroke">ME</text>` +
        `<text x="0" y="-60" text-anchor="middle" font-family="Bangers" font-size="52" letter-spacing="2" fill="#d6e0f5">+1 (555) 014-2271</text>` +
        `<circle cx="-120" cy="300" r="62" fill="#e83b2e" stroke="${INK}" stroke-width="6"/><circle cx="120" cy="300" r="62" fill="#2fbf5a" stroke="${INK}" stroke-width="6"/>`;
    } else {
      const c = nid("pc");
      s += `<defs><clipPath id="${c}"><rect x="-222" y="-430" width="444" height="860" rx="34"/></clipPath></defs>` + rect(-222, -430, 444, 860, "#05060c", 5, 'rx="34"');
      if (o.face) s += `<g clip-path="url(#${c})">${G("translate(0 60) scale(1.05)", head("biz", "scream", { lip: "x" }))}${rect(-222, -430, 444, 860, "#2a3a7a", 0, 'opacity="0.35"')}</g>`;
      s += pth("M -150,-400 L -40,-400 L -200,-60 Z", "#ffffff", 0, 'opacity="0.08"');
      if (o.crack) s += line("M 40,-430 L 0,-200 L 80,-60 L 20,120 L 110,300", 5, "#e8f4ff") + line("M 0,-200 L -120,-150", 4, "#e8f4ff") + line("M 80,-60 L 200,-20", 4, "#e8f4ff");
    }
    return s;
  }

  const P = {
    police(rand) {
      let s = rect(0, 0, 1080, 1920, "#0b1029") + dots(0, 0, 1080, 1920, 0.08, true) + city(rand, 200, 500, "#141c3a");
      s += pth("M 120,1100 L 120,640 L 540,360 L 960,640 L 960,1100 Z", "#2a3156", 8) + rect(460, 800, 160, 300, "#ffd27a", 7) + rect(200, 700, 180, 160, "#ffe9a8", 6) + rect(700, 700, 180, 160, "#ffe9a8", 6);
      s += bust("anne", "apron", "scream", { t: "translate(540 900) scale(0.22)" }) + G("translate(610 940) scale(0.35)", hand("point", L.CH.anne.skin));
      s += rect(0, 1100, 1080, 820, "#10142c", 6);
      // polis arabası
      s += G("translate(540 1480)", pth("M -420,0 L -380,-120 L -200,-130 L -140,-230 L 160,-230 L 230,-130 L 400,-120 L 430,0 L 430,90 L -420,90 Z", "#f2f4f7", 8) +
        rect(-150, -220, 290, 90, "#22305a", 6) + rect(-60, -280, 60, 50, "#e83b2e", 6) + rect(0, -280, 60, 50, "#2f6bff", 6) + rect(-420, -10, 850, 40, "#16121c") +
        `<text x="0" y="-30" text-anchor="middle" font-family="Bangers" font-size="70" fill="#16121c">POLICE</text>` +
        `<circle cx="-260" cy="90" r="80" fill="#16121c"/><circle cx="260" cy="90" r="80" fill="#16121c"/><circle cx="-260" cy="90" r="34" fill="#8a8f9c"/><circle cx="260" cy="90" r="34" fill="#8a8f9c"/>`);
      s += `<text x="820" y="420" text-anchor="middle" font-family="Bangers" font-size="110" fill="#ffd84a" stroke="${INK}" stroke-width="8" paint-order="stroke" transform="rotate(10 820 420)">WEE-OOO!</text>`;
      return s + rainOver(1);
    },
    run(rand) {
      let s = rect(0, 0, 1080, 1920, "#141c3e") + speedLines(rand, 540, 900, "#22306a", 80);
      s += me("terrified", "translate(540 1080) scale(1.15) rotate(-6)");
      s += line("M 120,1500 l 140,-40", 10) + line("M 120,1600 l 160,-30", 10) + line("M 960,1500 l -140,-40", 10);
      return s + rainOver(1);
    },
    streetBack(rand) {
      let s = street(rand) + me("scared", "translate(540 1360) scale(0.55)");
      for (const [x, y] of [[470, 1010], [610, 1000]]) s += line(`M ${x},${y} q 10,-20 0,-40`, 6, "#cfe4ff");   // nefes buharı
      return s + rainOver(1);
    },
    phoneRing(rand) {
      let s = rect(0, 0, 1080, 1920, "#10173a") + speedLines(rand, 540, 960, "#1c2754", 60) + rainOver(0.5);
      s += G("translate(520 1040) rotate(-6)", phoneUI("ring"));
      s += G("translate(520 1600) scale(1.9)", hand("grab", L.CH.biz.skin)) + pth("M 380,1680 L 660,1680 L 700,1940 L 340,1940 Z", "#2a2c36", 7);
      s += burst(820, 1380, 110, 230, 12, "#ffd84a", 8) + `<text x="820" y="1410" text-anchor="middle" font-family="Bangers" font-size="92" fill="#e83b2e" stroke="${INK}" stroke-width="6" paint-order="stroke" transform="rotate(10 820 1380)">AGAIN?!</text>`;
      return s;
    },
    answer(rand) {
      let s = rect(0, 0, 1080, 1920, "#12204a") + dots(0, 0, 1080, 1920, 0.1, true);
      s += me("scared", "translate(520 1080) scale(1.6)", { light: "right" });
      s += G("translate(800 1060) rotate(14)", rect(-50, -150, 100, 300, "#1a1c24", 7, 'rx="18"')) + G("translate(800 1180) scale(1.3) rotate(-20)", hand("grab", L.CH.biz.skin));
      return s + tint(BLUE, 0.08) + rainOver(0.6);
    },
    // üstte sen dinliyorsun, altta camın arkasındaki yarınki sen konuşuyor
    split(rand) {
      const t = nid("t"), b = nid("b");
      let s = `<defs><clipPath id="${t}"><rect x="0" y="0" width="1080" height="900"/></clipPath><clipPath id="${b}"><rect x="0" y="900" width="1080" height="1020"/></clipPath></defs>`;
      s += `<g clip-path="url(#${t})">${rect(0, 0, 1080, 900, "#12204a")}${me("scared", "translate(560 640) scale(1.05)", { light: "right" })}${G("translate(760 640) rotate(14) scale(0.7)", rect(-50, -150, 100, 300, "#1a1c24", 7, 'rx="18"'))}${rainOver(0.5)}</g>`;
      s += `<g clip-path="url(#${b})">${rect(0, 900, 1080, 1020, "#0a1a2a")}${speedLines(rand, 540, 1400, "#10304a", 50)}${tomorrow("tired", "translate(540 1440) scale(1.05)", { light: "left" })}${tint(CYAN, 0.16, 0, 1080, 900, 1020)}`;
      s += line("M 0,1120 L 300,1300 L 220,1600 L 420,1920", 5, "#d8f6ff") + line("M 1080,1000 L 820,1280 L 900,1560", 5, "#d8f6ff") + `</g>`;
      return s + line("M 0,900 L 1080,900", 14);
    },
    tomorrowClose(rand) {
      let s = rect(0, 0, 1080, 1920, "#0a1a2a") + burst(540, 900, 420, 820, 16, "#0f2a40", 8);
      s += tomorrowHead("terrified", "translate(540 1000) scale(2.9)", { light: "left" });
      s += line("M 0,500 L 360,800 L 260,1200 L 520,1920", 6, "#d8f6ff") + line("M 1080,300 L 760,700 L 880,1100", 6, "#d8f6ff");
      return s + tint(CYAN, 0.12);
    },
    meAsk(rand) {
      let s = rect(0, 0, 1080, 1920, "#13224e") + speedLines(rand, 540, 980, "#1d3168", 56);
      s += me("scared", "translate(540 1100) scale(1.65)", { light: "right" });
      return s + rainOver(0.6);
    },
    everything(rand) {
      // aynanın içine çekilen hayatın: aile fotoğrafı, kimlik, anahtarlar
      let s = rect(0, 0, 1080, 1920, "#1a0f33") + speedLines(rand, 540, 900, "#2c1a55", 70);
      s += pth("M 290,420 C 290,240 790,240 790,420 L 790,1360 L 290,1360 Z", "#3a2a6a", 12) + pth("M 320,440 C 320,290 760,290 760,440 L 760,1330 L 320,1330 Z", "#2a1a50", 6);
      s += G("translate(540 880) scale(1.1)", head("biz", "creepy", { lip: "x" })) + tint(VIOLET, 0.12);
      s += G("translate(180 600) rotate(-20)", rect(-110, -130, 220, 260, "#ffffff", 6) + rect(-92, -112, 184, 180, "#9cc6e6", 4) + G("translate(-30 -20) scale(0.3)", head("anne", "smile")) + G("translate(40 -10) scale(0.26)", head("cocuk", "smile")));
      s += G("translate(900 700) rotate(16)", rect(-150, -95, 300, 190, "#f4f1ea", 6, 'rx="16"') + rect(-130, -70, 90, 110, "#c9d6e6", 4) + `<text x="40" y="-20" font-family="Bangers" font-size="44" fill="${INK}">YOUR</text><text x="40" y="30" font-family="Bangers" font-size="44" fill="${INK}">NAME</text>`);
      s += G("translate(220 1500) rotate(-30)", `<circle cx="0" cy="0" r="50" fill="none" stroke="${INK}" stroke-width="16"/>` + pth("M 40,-14 L 200,-14 L 200,14 L 180,14 L 180,44 L 150,44 L 150,14 L 40,14 Z", "#e5b54a", 6));
      s += G("translate(860 1520) rotate(10)", pth("M -150,40 L 0,-90 L 150,40 L 150,180 L -150,180 Z", "#e2b177", 7) + rect(-30, 90, 60, 90, "#7a5c48", 5));
      for (const [x1, y1] of [[260, 680], [800, 760], [300, 1430], [800, 1460]]) s += line(`M ${x1},${y1} Q ${(x1 + 540) / 2},${(y1 + 880) / 2 - 80} 540,880`, 6, "#d6b0ff", 'stroke-dasharray="18 18" opacity="0.7"');
      return s;
    },
    mirrorDoors(rand) {
      let s = rect(0, 0, 1080, 1920, "#0c0c1e") + pth("M 0,1920 L 400,900 L 680,900 L 1080,1920 Z", "#1b1b34", 6);
      for (let k = 0; k < 4; k++) for (const side of [-1, 1]) {
        const sc = 1 - k * 0.22, x = 540 + side * (380 - k * 85), y = 980 - k * 40, w = 190 * sc, h = 560 * sc;
        s += rect(x - w / 2, y - h / 2, w, h, "#2a3a6a", 7 * sc) + rect(x - w / 2 + 10 * sc, y - h / 2 + 10 * sc, w - 20 * sc, h - 20 * sc, "#4a6aa0", 3) +
          `<circle cx="${x - side * w * 0.32}" cy="${y + 20 * sc}" r="${12 * sc}" fill="#e5b54a" stroke="${INK}" stroke-width="${4 * sc}"/>` +
          line(`M ${x - w / 4},${y - h / 3} L ${x + w / 6},${y - h / 2.4}`, 4 * sc, "#ffffff", 'opacity="0.4"');
      }
      s += rect(450, 760, 180, 300, "#6a8ad0", 8) + G("translate(540 900) scale(0.42)", head("biz", "neutral", { lip: "x" }));
      return s + tint(VIOLET, 0.08);
    },
    puddle(rand) {
      // su birikintisinde ters yansıman
      let s = rect(0, 0, 1080, 1920, "#0e1430") + rect(0, 0, 1080, 1920, "#1a2550", 0, 'opacity="0.6"');
      s += `<ellipse cx="540" cy="1050" rx="520" ry="640" fill="#1d3b6a" stroke="${INK}" stroke-width="10"/>`;
      const c = nid("pd");
      s += `<defs><clipPath id="${c}"><ellipse cx="540" cy="1050" rx="510" ry="630"/></clipPath></defs><g clip-path="url(#${c})">`;
      s += G("translate(540 1020) scale(-1.6 1.6)", head("biz", "scared", { lip: "x" })) + tint(CYAN, 0.18);
      for (let i = 0; i < 6; i++) s += `<ellipse cx="540" cy="1050" rx="${120 + i * 90}" ry="${60 + i * 50}" fill="none" stroke="#cfe8ff" stroke-width="4" opacity="${0.5 - i * 0.07}"/>`;
      return s + `</g>` + rainOver(0.7);
    },
    midnight(rand) {
      let s = rect(0, 0, 1080, 1920, "#1a0a1e") + speedLines(rand, 540, 960, "#2c1030", 60);
      s += `<circle cx="540" cy="960" r="400" fill="#f4efe0" stroke="${INK}" stroke-width="16"/>`;
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += line(`M ${540 + Math.sin(a) * 340},${960 - Math.cos(a) * 340} L ${540 + Math.sin(a) * 380},${960 - Math.cos(a) * 380}`, i % 3 ? 8 : 16); }
      s += `<text x="540" y="680" text-anchor="middle" font-family="Bangers" font-size="110" fill="#e83b2e">XII</text>`;
      s += line("M 540,960 L 532,690", 22, "#16121c") + line("M 540,960 L 520,640", 10, "#e83b2e") + `<circle cx="540" cy="960" r="26" fill="${INK}"/>`;
      s += `<text x="540" y="1560" text-anchor="middle" font-family="Bangers" font-size="150" fill="#e83b2e" stroke="${INK}" stroke-width="10" paint-order="stroke">11:59</text>`;
      return s;
    },
    trapped(rand) {
      // camın arkasında hapsolmuş yarınki sen, elleri cama dayalı
      let s = rect(0, 0, 1080, 1920, "#06101c") + dots(0, 0, 1080, 1920, 0.1, true);
      s += tomorrow("tired", "translate(540 1120) scale(1.4)", { light: "left" });
      s += G("translate(250 820) scale(2)", hand("open", L.CH.biz.skin)) + G("translate(830 800) scale(2)", hand("open", L.CH.biz.skin));
      s += tint(CYAN, 0.2) + rect(40, 160, 1000, 1600, "none", 0, `stroke="#cfe8ff" stroke-width="12" fill="none" opacity="0.6"`);
      s += line("M 40,600 L 300,760 L 240,1100 L 440,1500 L 400,1760", 5, "#e8f6ff") + line("M 1040,420 L 800,620 L 860,980", 5, "#e8f6ff") + line("M 300,760 L 120,900", 4, "#e8f6ff");
      return s;
    },
    whereAreYou(rand) {
      let s = rect(0, 0, 1080, 1920, "#0f1a40") + speedLines(rand, 540, 980, "#18275a", 50);
      s += me("terrified", "translate(520 1100) scale(1.6)", { light: "right" });
      s += G("translate(800 1080) rotate(14)", rect(-50, -150, 100, 300, "#1a1c24", 7, 'rx="18"')) + G("translate(800 1200) scale(1.3) rotate(-20)", hand("grab", L.CH.biz.skin));
      return s + rainOver(0.5);
    },
    silence(rand) {
      let s = rect(0, 0, 1080, 1920, "#05070f");
      s += me("scared", "translate(540 1200) scale(1.1)", { light: "right" }) + rect(0, 0, 1080, 1920, "#000", 0, 'opacity="0.55"');
      s += `<text x="540" y="560" text-anchor="middle" font-family="Bangers" font-size="160" fill="#ffffff" opacity="0.85" letter-spacing="40">. . .</text>`;
      return s;
    },
    knock(rand) {
      let s = rect(0, 0, 1080, 1920, "#0b0f22") + speedLines(rand, 540, 960, "#141a36", 50);
      s += G("translate(540 1000) rotate(4)", phoneUI("dark"));
      s += G("translate(540 1560) scale(1.9)", hand("grab", L.CH.biz.skin)) + pth("M 400,1640 L 680,1640 L 720,1940 L 360,1940 Z", "#2a2c36", 7);
      for (const [x, y, r] of [[230, 520, -12], [860, 760, 10], [250, 1180, -6]]) s += `<text x="${x}" y="${y}" text-anchor="middle" font-family="Bangers" font-size="110" fill="#e8f6ff" stroke="${INK}" stroke-width="8" paint-order="stroke" transform="rotate(${r} ${x} ${y})">KNOCK</text>`;
      for (let i = 0; i < 3; i++) s += line(`M ${300 - i * 30},${980 + i * 40} l -40,0`, 6, "#e8f6ff") + line(`M ${780 + i * 30},${980 + i * 40} l 40,0`, 6, "#e8f6ff");
      return s;
    },
    turnOver(rand) {
      let s = rect(0, 0, 1080, 1920, "#0b0f22");
      s += G("translate(540 1000) rotate(-28) scale(0.42 1)", phoneUI("dark"));
      s += G("translate(380 1300) scale(2) rotate(30)", hand("grab", L.CH.biz.skin)) + G("translate(720 760) scale(1.6) rotate(-140)", hand("open", L.CH.biz.skin));
      s += line("M 300,500 Q 540,380 780,500", 8, "#ffd84a") + pth("M 780,500 L 740,450 L 800,470 Z", "#ffd84a", 6);
      return s;
    },
    screamScreen(rand) {
      let s = rect(0, 0, 1080, 1920, "#05060c") + burst(540, 960, 460, 900, 18, "#120a26", 8);
      s += G("translate(540 960) scale(1.85)", phoneUI("dark", { face: true, crack: true }));
      return s + tint(VIOLET, 0.06);
    },
  };
  Object.assign(L.PANELS, P);
})();
