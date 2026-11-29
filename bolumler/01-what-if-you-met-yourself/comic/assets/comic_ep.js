/* "What If You Met Yourself" panels. Both men are drawn by the same bust("biz", ...) call,
 * so they are identical by construction. Main = cool blue light, twin = violet light. */
(function () {
  const L = Comic.lib, { INK, G, pth, line, rect, dots, lin, nid, head, bust, hand, speedLines, burst, city, rainOver } = L;
  const BLUE = "#3fa8ff", VIOLET = "#b05cff";

  const me = (expr, t, o = {}) => bust("biz", "hoodie", expr, Object.assign({ t, wet: true, lip: "me" }, o));
  const twin = (expr, t, o = {}) => bust("biz", "hoodie", expr, Object.assign({ t, wet: true, lip: "twin" }, o));
  const meHead = (expr, t, o = {}) => head("biz", expr, Object.assign({ t, wet: true, lip: "me" }, o));
  const twinHead = (expr, t, o = {}) => head("biz", expr, Object.assign({ t, wet: true, lip: "twin" }, o));
  const tint = (col, op, x = 0, w = 1080) => rect(x, 0, w, 1920, col, 0, `opacity="${op}"`);

  function street(rand, o = {}) {
    const sky = nid("sky");
    let s = `<defs>${lin(sky, [[0, "#070b1f"], [0.55, "#1a2550"], [1, "#2b2260"]])}</defs>` + rect(0, 0, 1080, 1920, `url(#${sky})`);
    s += dots(0, 0, 1080, 1100, 0.07, true);
    // buildings in perspective, both sides
    for (const side of [-1, 1]) {
      for (let k = 0; k < 5; k++) {
        const xIn = 540 + side * (120 + k * 70), xOut = 540 + side * (230 + k * 170);
        const top = 520 - k * 150 - rand() * 80, bot = 1180 + k * 40;
        const col = side < 0 ? ["#1b2546", "#202b52", "#16203e"][k % 3] : ["#2a1f4e", "#24204a", "#1d1a3e"][k % 3];
        s += pth(`M ${xIn},${bot - 60} L ${xOut},${bot} L ${xOut},${top - 60} L ${xIn},${top}`, col, 6);
        for (let r = 0; r < 7; r++) for (let q = 0; q < 2; q++) if (rand() < 0.4) {
          const v = (r + .3) / 8, wx = xIn + (xOut - xIn) * (.25 + q * .4), wy = top + (bot - top) * v;
          s += rect(Math.min(wx, wx + side * 30), wy, 30, 34, side < 0 ? "#7fd0ff" : "#d6a6ff", 3);
        }
      }
    }
    // road + puddle reflections
    s += pth("M 470,1120 L 610,1120 L 1300,1920 L -220,1920 Z", "#10142c", 7);
    s += `<path d="M 480,1180 L 600,1180 L 760,1920 L 320,1920 Z" fill="${BLUE}" opacity="0.16"/>`;
    for (let i = 0; i < 9; i++) { const y = 1260 + i * 72; s += line(`M ${260 + rand() * 260},${y} l ${120 + rand() * 220},0`, 5, i % 2 ? "#9fd4ff" : "#d6b0ff", 'opacity="0.45"'); }
    // street lamps with flat light cones
    for (const [x, c] of [[250, BLUE], [830, VIOLET]]) {
      s += line(`M ${x},1240 L ${x},560`, 12) + line(`M ${x},560 q ${x < 540 ? 60 : -60},-40 ${x < 540 ? 120 : -120},0`, 12);
      const hx = x < 540 ? x + 120 : x - 120;
      s += `<path d="M ${hx - 30},572 L ${hx + 30},572 L ${hx + 170},1240 L ${hx - 170},1240 Z" fill="${c}" opacity="0.13"/>` + pth(`M ${hx - 34},556 L ${hx + 34},556 L ${hx + 22},582 L ${hx - 22},582 Z`, "#fff3c4", 5);
    }
    if (o.fog !== false) s += rect(0, 1040, 1080, 140, "#5a6aa0", 0, 'opacity="0.18"');
    return s;
  }

  const PANELS = {
    street(rand) {
      return street(rand) + me("neutral", "translate(540 1360) scale(0.62)") + rainOver(1);
    },
    meet(rand) {
      let s = street(rand) + tint("#0a0f2a", 0.35) + tint(BLUE, 0.12, 0, 540) + tint(VIOLET, 0.14, 540, 540);
      s += me("suspicious", "translate(290 1150) scale(0.82)", { e: { look: [14, 0] }, light: "right" });
      s += twin("neutral", "translate(790 1150) scale(0.82)", { e: { look: [-14, 0] }, light: "left" });
      return s + rainOver(0.9);
    },
    same(rand) {
      const l = nid("cl"), r = nid("cr");
      let s = `<defs><clipPath id="${l}"><rect x="0" y="0" width="540" height="1920"/></clipPath><clipPath id="${r}"><rect x="540" y="0" width="540" height="1920"/></clipPath></defs>`;
      s += `<g clip-path="url(#${l})">${rect(0, 0, 1080, 1920, "#16285a")}${speedLines(rand, 540, 900, "#22397a", 50)}${meHead("neutral", "translate(540 900) scale(3.1)")}${tint(BLUE, 0.12)}</g>`;
      s += `<g clip-path="url(#${r})">${rect(0, 0, 1080, 1920, "#2c1a5a")}${speedLines(rand, 540, 900, "#3e2680", 50)}${G("translate(1080 0) scale(-1 1)", twinHead("neutral", "translate(540 900) scale(3.1)"))}${tint(VIOLET, 0.14)}</g>`;
      return s + line("M 540,0 L 540,1920", 14) + rainOver(0.6);
    },
    stop(rand) {
      let s = street(rand) + tint("#0a0f2a", 0.25);
      s += me("neutral", "translate(330 1330) scale(0.5)", { e: { look: [14, 0] } }) + twin("neutral", "translate(750 1330) scale(0.5)", { e: { look: [-14, 0] } });
      // their reflections in the wet road
      s += G("translate(0 2660) scale(1 -1)", `<g opacity="0.22">${me("neutral", "translate(330 1330) scale(0.5)")}${twin("neutral", "translate(750 1330) scale(0.5)")}</g>`);
      return s + rainOver(1);
    },
  };

  // raised-hand variants: main raises his RIGHT hand (viewer's left), twin his LEFT (viewer's right) - a mirror
  function arm(x, y, sc, side, skin) {
    return G(`translate(${x} ${y}) scale(${sc})`, pth(`M ${side * 150},300 C ${side * 210},160 ${side * 240},0 ${side * 250},-200 L ${side * 330},-196 C ${side * 330},20 ${side * 300},200 ${side * 240},360 Z`, "#2e3240", 7) +
      G(`translate(${side * 290} -250) scale(1.25)`, hand("open", skin)));
  }
  function handsPanel(rand, stage) {
    let s = rect(0, 0, 1080, 1920, "#141c3e") + tint(BLUE, 0.16, 0, 540) + tint(VIOLET, 0.18, 540, 540) + dots(0, 0, 1080, 1920, 0.08, true);
    s += line("M 540,0 L 540,1920", 10);
    const skin = L.CH.biz.skin;
    s += me(stage === 0 ? "suspicious" : stage === 1 ? "suspicious" : "scared", "translate(290 1060) scale(0.78)", { light: "right" });
    s += twin(stage === 2 ? "neutral" : "neutral", "translate(790 1060) scale(0.78)", { light: "left" });
    if (stage >= 1) s += arm(290, 1060, 0.78, -1, skin);
    if (stage >= 2) s += arm(790, 1060, 0.78, 1, skin);
    return s + rainOver(0.7);
  }
  PANELS.hands0 = (r) => handsPanel(r, 0);
  PANELS.hands1 = (r) => handsPanel(r, 1);
  PANELS.hands2 = (r) => handsPanel(r, 2);

  Object.assign(PANELS, {
    twinSmile(rand) {
      let s = rect(0, 0, 1080, 1920, "#2a1650") + speedLines(rand, 540, 980, "#3d2275", 64) + dots(0, 0, 1080, 1920, 0.1, true);
      s += twin("fearSmile", "translate(540 1060) scale(1.75)", { light: "left" });
      return s + tint(VIOLET, 0.12) + rainOver(0.7);
    },
    meWho(rand) {
      let s = rect(0, 0, 1080, 1920, "#13224e") + speedLines(rand, 540, 980, "#1d3168", 56);
      s += me("suspicious", "translate(540 1080) scale(1.75)", { light: "right" });
      return s + tint(BLUE, 0.1) + rainOver(0.7);
    },
    twinTerrified(rand) {
      let s = rect(0, 0, 1080, 1920, "#34144e") + burst(540, 900, 420, 820, 16, "#4a1d6e", 10) + speedLines(rand, 540, 900, "#1a0a2a", 70);
      s += twinHead("terrified", "translate(540 1000) scale(3.0)", { light: "left" });
      for (const [x, y] of [[200, 640], [880, 600], [860, 1180]]) s += pth(`M ${x},${y} q 10,26 0,38 q -10,-12 0,-38 Z`, "#bcd6ff", 4); // sweat drops
      return s + tint(VIOLET, 0.1) + rainOver(0.5);
    },
    meLaugh(rand) {
      let s = rect(0, 0, 1080, 1920, "#17295a") + dots(0, 0, 1080, 1920, 0.1, true);
      s += me("laugh", "translate(540 1080) scale(1.75)", { light: "right" });
      s += `<text x="840" y="520" font-family="Bangers" font-size="120" fill="#ffd84a" stroke="${INK}" stroke-width="8" paint-order="stroke" transform="rotate(12 840 520)">HA!</text>`;
      return s + rainOver(0.6);
    },
    whisper(rand) {
      let s = rect(0, 0, 1080, 1920, "#0e1230") + tint(BLUE, 0.1, 0, 560) + tint(VIOLET, 0.12, 560, 520);
      s += meHead("scared", "translate(380 1080) scale(2.35)", { e: { look: [14, 0] }, light: "right" });
      s += twinHead("whisper", "translate(960 900) scale(2.35) rotate(-10)", { light: "left" });
      return s + rainOver(0.4);
    },
    bed(rand) {
      let s = rect(0, 0, 1080, 1920, "#c9ccd2") + dots(0, 0, 1080, 1920, 0.08);
      s += rect(120, 260, 420, 640, "#eef2f6", 8) + line("M 330,260 L 330,900", 8) + line("M 120,580 L 540,580", 8);
      s += rect(0, 1300, 1080, 620, "#9aa0aa", 0);
      s += pth("M 40,1260 L 1060,1260 L 1060,1720 L 40,1720 Z", "#d7dbe2", 8) + pth("M 80,1150 L 420,1150 L 430,1290 L 70,1290 Z", "#f2f4f7", 7);
      s += bust("biz", "hoodie", "scared", { t: "translate(560 1080) scale(0.7)", lip: "me" });
      s += pth("M 40,1420 C 300,1360 700,1380 1060,1420 L 1060,1760 L 40,1760 Z", "#b7bec9", 8) + dots(40, 1420, 1020, 340, 0.15);
      return s;
    },
    family(rand) {
      // soğuk, soluk mutfak: herkes ona yabancıya bakar gibi bakıyor
      let s = rect(0, 0, 1080, 1920, "#aeb4bf") + dots(0, 0, 1080, 1920, 0.08);
      s += rect(0, 0, 1080, 360, "#9aa1ad") + line("M 0,360 L 1080,360", 6);
      for (let i = 0; i < 4; i++) s += rect(40 + i * 250, 60, 220, 260, "#c3c8d1", 6) + `<circle cx="${220 + i * 250}" cy="190" r="10" fill="${INK}"/>`;   // dolaplar
      s += rect(800, 420, 240, 820, "#dfe3e8", 7) + line("M 800,700 L 1040,700", 6) + line("M 1010,480 L 1010,640", 8) + line("M 1010,760 L 1010,900", 8); // buzdolabı
      s += rect(70, 440, 330, 300, "#e9edf2", 7) + line("M 235,440 L 235,740", 6) + line("M 70,590 L 400,590", 6);                                           // pencere
      // arka sıra
      s += bust("nine", "cardigan", "scared", { t: "translate(300 1010) scale(0.54) rotate(-4)" });
      s += bust("babaK", "flannel", "angry", { t: "translate(680 950) scale(0.68) rotate(3)" });
      // masa
      s += pth("M -40,1290 L 1120,1250 L 1120,1420 L -40,1460 Z", "#8a6e5a", 8) + dots(0, 1250, 1080, 200, 0.18);
      s += pth("M -40,1460 L 1120,1420 L 1120,1940 L -40,1940 Z", "#6e5646", 8) + dots(0, 1420, 1080, 520, 0.22);
      s += G("translate(520 1270)", pth("M -40,-50 L 40,-50 L 34,10 L -34,10 Z", "#f4f1ea", 5) + line("M 40,-36 q 26,4 22,24 q -4,12 -24,10", 5)) + G("translate(330 1300) rotate(70)", pth("M -40,-50 L 40,-50 L 34,10 L -34,10 Z", "#f4f1ea", 5));
      // ön sıra
      s += bust("sevgili", "cream", "shocked", { t: "translate(250 1430) scale(0.74) rotate(-6)" });
      s += G("translate(250 1430) scale(0.74) rotate(-6)", G("translate(30 150) scale(1.05) rotate(-8)", hand("open", L.CH.sevgili.skin)));   // eli ağzında
      s += bust("cocuk", "tee", "suspicious", { t: "translate(800 1500) scale(0.5) rotate(5)" });
      s += `<text x="500" y="840" text-anchor="middle" font-family="Bangers" font-size="190" fill="#ffffff" stroke="${INK}" stroke-width="12" paint-order="stroke" transform="rotate(-8 500 840)">?!</text>`;
      return s;
    },
    phone(rand) {
      let s = rect(0, 0, 1080, 1920, "#10173a") + speedLines(rand, 540, 960, "#1c2754", 60) + rainOver(0.5);
      s += burst(830, 430, 110, 220, 12, "#ffd84a", 8);
      s += `<text x="830" y="460" text-anchor="middle" font-family="Bangers" font-size="88" fill="#e83b2e" stroke="${INK}" stroke-width="6" paint-order="stroke" transform="rotate(10 830 430)">RRRING!</text>`;
      s += G("translate(520 1040) rotate(-6)", `
        ${rect(-250, -470, 500, 940, "#1a1c24", 9, 'rx="60"')}${rect(-222, -430, 444, 860, "#1d2a52", 5, 'rx="34"')}
        <text x="0" y="-280" text-anchor="middle" font-family="Bangers" font-size="44" letter-spacing="4" fill="#a8b6d8">INCOMING CALL</text>
        <text x="0" y="-140" text-anchor="middle" font-family="Bangers" font-size="150" fill="#ffffff" stroke="${INK}" stroke-width="6" paint-order="stroke">ME</text>
        <text x="0" y="-60" text-anchor="middle" font-family="Bangers" font-size="52" letter-spacing="2" fill="#d6e0f5">+1 (555) 014-2271</text>
        <circle cx="-120" cy="300" r="62" fill="#e83b2e" stroke="${INK}" stroke-width="6"/><circle cx="120" cy="300" r="62" fill="#2fbf5a" stroke="${INK}" stroke-width="6"/>`);
      s += G("translate(520 1600) scale(1.9)", hand("grab", L.CH.biz.skin)) + pth("M 380,1680 L 660,1680 L 700,1940 L 340,1940 Z", "#2e3240", 7);
      return s;
    },
    listen(rand) {
      let s = rect(0, 0, 1080, 1920, "#12204a") + dots(0, 0, 1080, 1920, 0.1, true);
      s += me("terrified", "translate(520 1080) scale(1.6)", { light: "right" });
      s += G("translate(800 1060) rotate(14)", rect(-50, -150, 100, 300, "#1a1c24", 7, 'rx="18"')) + G("translate(800 1180) scale(1.3) rotate(-20)", hand("grab", L.CH.biz.skin));
      for (let i = 0; i < 3; i++) s += line(`M ${880 + i * 34},${930 - i * 10} q 30,40 0,90`, 7, "#ffd84a");
      return s + tint(BLUE, 0.1) + rainOver(0.6);
    },
    lookUp(rand) {
      let s = rect(0, 0, 1080, 1920, "#0e1838") + speedLines(rand, 540, 300, "#1b2a5c", 50);
      s += me("lookUp", "translate(540 1180) scale(1.75)", { light: "right" });
      return s + rainOver(0.8);
    },
    empty(rand) {
      // top: the empty street   bottom: his face, realising
      const t = nid("ct"), b = nid("cb");
      let s = `<defs><clipPath id="${t}"><rect x="0" y="0" width="1080" height="1160"/></clipPath><clipPath id="${b}"><rect x="0" y="1160" width="1080" height="760"/></clipPath></defs>`;
      s += `<g clip-path="url(#${t})">${G("translate(0 -260)", street(rand, { fog: true }))}${rainOver(1)}</g>`;
      s += `<g clip-path="url(#${b})">${rect(0, 1160, 1080, 760, "#162a5e")}${speedLines(rand, 540, 1560, "#20377a", 40)}${meHead("scared", "translate(540 1600) scale(2.6)", { light: "right" })}</g>`;
      return s + line("M 0,1160 L 1080,1160", 14);
    },
  });

  function reflection(rand, expr) {
    let s = rect(0, 0, 1080, 1920, "#070b1c");
    const g = nid("glass");
    s += `<defs>${lin(g, [[0, "#173a5a"], [1, "#1d1440"]])}</defs>`;
    s += rect(70, 160, 940, 1500, `url(#${g})`, 12);
    const c = nid("gc");
    s += `<defs><clipPath id="${c}"><rect x="76" y="166" width="928" height="1488"/></clipPath></defs>`;
    s += `<g clip-path="url(#${c})"><g opacity="0.92">${twin(expr, "translate(540 860) scale(1.5)", { light: "left" })}</g>${tint("#7fd8ff", 0.16)}${tint(VIOLET, 0.1)}`;
    for (let i = 0; i < 40; i++) { const x = 90 + rand() * 900, y = 180 + rand() * 1400; s += line(`M ${x},${y} l 0,${30 + rand() * 80}`, 4, "#cfe8ff", 'opacity="0.55"'); }
    s += pth("M 120,200 L 300,200 L 120,520 Z", "#ffffff", 0, 'opacity="0.08"') + `</g>`;
    s += rect(40, 1660, 1000, 70, "#1b1e28", 8);
    // the real man from behind, foreground (back of head + hood)
    s += G("translate(860 1640) scale(1.15)", pth("M -150,-30 C -184,-120 -150,-200 -60,-226 C 30,-250 150,-210 162,-110 C 170,-60 156,30 120,120 L -120,120 Z", L.CH.biz.hair, 7) +
      pth("M -250,500 L -242,180 C -236,100 -172,60 -60,40 L 60,40 C 172,60 236,100 242,180 L 250,500 Z", "#2e3240", 7));
    return s;
  }
  PANELS.reflNeutral = (r) => reflection(r, "neutral");
  PANELS.reflGrin = (r) => reflection(r, "creepy");

  Object.assign(L.PANELS, PANELS);
})();
