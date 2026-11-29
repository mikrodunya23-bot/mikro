/* Part 2 — "He's Already Home". Same man drawn by bust("biz", ...): main (lip "me") and twin (lip "twin").
 * Mother = "anne" (lip "mom"), little brother = "cocuk" (same kid as Part 1). */
(function () {
  const L = Comic.lib, { INK, G, pth, line, rect, dots, lin, nid, head, bust, hand, speedLines, burst, rainOver } = L;
  const BLUE = "#3fa8ff", VIOLET = "#b05cff", GOLD = "#ffcf7a";
  const me = (expr, t, o = {}) => bust("biz", o.kind || "hoodie", expr, Object.assign({ t, lip: "me" }, o));
  const twin = (expr, t, o = {}) => bust("biz", "hoodie", expr, Object.assign({ t, lip: "twin" }, o));
  const mom = (expr, t, o = {}) => bust("anne", "apron", expr, Object.assign({ t, lip: "mom" }, o));
  const tint = (col, op, x = 0, w = 1080, y = 0, h = 1920) => rect(x, y, w, h, col, 0, `opacity="${op}"`);
  const tears = (t) => G(t, line("M -54,24 Q -60,60 -54,96", 7, "#8fd0ff") + line("M 54,24 Q 60,60 54,96", 7, "#8fd0ff"));

  function bedroom(rand) {
    let s = rect(0, 0, 1080, 1920, "#d9cbe0") + dots(0, 0, 1080, 1920, 0.07);
    s += rect(560, 220, 420, 620, "#fff4d6", 8) + line("M 770,220 L 770,840", 8) + line("M 560,530 L 980,530", 8);
    s += `<path d="M 560,840 L 980,840 L 1080,1500 L 300,1500 Z" fill="${GOLD}" opacity="0.28"/>`;            // güneş ışığı
    s += pth("M 470,220 C 520,400 500,700 540,860 L 470,860 Z", "#9b7bb0", 6) + pth("M 1070,220 C 1020,400 1040,700 1000,860 L 1070,860 Z", "#9b7bb0", 6);
    s += rect(0, 1240, 1080, 680, "#b9a6c6");
    return s;
  }
  function kitchen(rand, cold) {
    let s = rect(0, 0, 1080, 1920, cold ? "#b4bac6" : "#e6dccb") + dots(0, 0, 1080, 1920, 0.07);
    s += rect(0, 0, 1080, 340, cold ? "#a0a7b4" : "#d4c6ae") + line("M 0,340 L 1080,340", 6);
    for (let i = 0; i < 4; i++) s += rect(40 + i * 250, 50, 220, 260, cold ? "#c6cbd4" : "#efe5d2", 6) + `<circle cx="${220 + i * 250}" cy="180" r="10" fill="${INK}"/>`;
    s += rect(0, 1260, 1080, 660, cold ? "#8d96a6" : "#c9b89c") + dots(0, 1260, 1080, 660, 0.12);
    for (let i = 0; i < 6; i++) s += line(`M ${i * 200},1260 L ${i * 200 - 140},1920`, 4, cold ? "#7a8394" : "#b7a688");
    return s;
  }
  function fridge(rand, x, y, w, h) {
    return rect(x, y, w, h, "#eef1f4", 8) + line(`M ${x},${y + h * .33} L ${x + w},${y + h * .33}`, 6) + line(`M ${x + w - 40},${y + 50} L ${x + w - 40},${y + h * .28}`, 10) + line(`M ${x + w - 40},${y + h * .4} L ${x + w - 40},${y + h * .6}`, 10);
  }
  // polaroid: biz (sen... ya da o) aileyle gülümsüyor
  function photo(x, y, rot, sc, who2, creepy) {
    const inner = rect(-130, -150, 260, 300, "#ffffff", 6) + rect(-112, -132, 224, 210, creepy ? "#5a4a86" : "#9cc6e6", 4) +
      G("translate(-40 -20) scale(0.36)", head("biz", creepy ? "creepy" : "smile")) + (who2 ? G("translate(52 -6) scale(0.32)", head(who2, "smile")) : "") +
      `<circle cx="0" cy="-158" r="16" fill="#e83b2e" stroke="${INK}" stroke-width="5"/>`;
    return G(`translate(${x} ${y}) rotate(${rot}) scale(${sc})`, inner);
  }
  function bag(x, y, sc) {
    return G(`translate(${x} ${y}) scale(${sc})`, line("M -30,-150 L -10,-260", 18, "#e2b06a") + pth("M 10,-150 C 0,-220 40,-250 60,-210 C 40,-190 30,-170 30,-150 Z", "#3fae5a", 5) +
      pth("M -110,-160 L 110,-160 L 96,150 L -96,150 Z", "#c99a62", 7) + line("M -110,-120 L 110,-120", 5) + dots(-100, -150, 200, 290, 0.12));
  }

  const P = {
    wakeBed(rand) {
      let s = bedroom(rand);
      s += pth("M 40,1180 L 1040,1180 L 1040,1700 L 40,1700 Z", "#efe6f2", 8) + pth("M 80,1060 L 440,1060 L 452,1220 L 68,1220 Z", "#ffffff", 7);
      s += me("sleepy", "translate(300 1060) scale(0.72)", { kind: "darktee" });
      s += pth("M 40,1330 C 320,1270 720,1290 1040,1330 L 1040,1720 L 40,1720 Z", "#b49ac4", 8) + dots(40, 1330, 1000, 390, 0.14);
      return s;
    },
    wakeFace(rand) {
      let s = bedroom(rand) + tint(GOLD, 0.16);
      s += me("calm", "translate(560 1100) scale(1.65)", { kind: "darktee", light: "left" });
      return s;
    },
    kitchenEnter(rand) {
      let s = kitchen(rand) + fridge(rand, 760, 400, 280, 860);
      s += mom("smile", "translate(400 1060) scale(0.85)") + G("translate(400 1060) scale(0.85)", G("translate(200 520) scale(1.1)", rect(-50, -70, 100, 120, "#ffffff", 6) + line("M 50,-50 q 30,4 26,30 q -4,16 -26,14", 6) + hand("grab", L.CH.anne.skin)));
      s += pth("M 0,1440 L 1080,1440 L 1080,1920 L 0,1920 Z", "#8a6e5a", 8) + dots(0, 1440, 1080, 480, 0.18);
      return s;
    },
    mugDrop(rand) {
      let s = rect(0, 0, 1080, 1920, "#f2e3c8") + speedLines(rand, 540, 700, "#d8c39e", 60);
      s += G("translate(540 900) rotate(28)", rect(-130, -160, 260, 280, "#ffffff", 9) + line("M 130,-110 q 70,10 60,70 q -10,40 -60,34", 10) + `<path d="M -110,-150 Q 0,-200 110,-150 L 110,-120 L -110,-120 Z" fill="#6b3d1e"/>`);
      for (let i = 0; i < 7; i++) s += pth(`M ${420 + i * 40},${640 - (i % 3) * 30} q 14,30 0,44 q -14,-14 0,-44 Z`, "#7a4a26", 4);   // sıçrayan kahve
      s += line("M 380,620 l -30,-80", 8) + line("M 540,560 l 0,-90", 8) + line("M 700,620 l 30,-80", 8);
      s += G("translate(300 1500) rotate(-20) scale(1.6)", hand("open", L.CH.anne.skin)) + G("translate(800 1520) rotate(20) scale(1.6)", hand("open", L.CH.anne.skin));
      return s;
    },
    crash(rand) {
      let s = rect(0, 0, 1080, 1920, "#ffd84a") + rect(0, 0, 1080, 1920, `url(#${L.P().dotsBig})`, 0, 'opacity="0.16"');
      s += burst(540, 860, 300, 560, 14, "#e83b2e", 10) + burst(540, 860, 200, 380, 12, "#fff3c4", 8);
      s += `<text x="540" y="950" text-anchor="middle" font-family="Bangers" font-size="250" fill="#ffd84a" stroke="${INK}" stroke-width="14" paint-order="stroke" transform="rotate(-8 540 860)">CRASH!</text>`;
      s += pth("M -20,1500 L 1100,1460 L 1100,1940 L -20,1940 Z", "#c9b89c", 8);
      for (const [x, y, r] of [[380, 1560, 20], [520, 1600, -30], [660, 1550, 50], [460, 1680, 10], [720, 1660, -60]]) s += pth("M -40,-20 L 40,-30 L 30,30 L -30,20 Z", "#ffffff", 6, `transform="translate(${x} ${y}) rotate(${r})"`);
      s += `<ellipse cx="560" cy="1640" rx="300" ry="60" fill="#6b3d1e" opacity="0.6"/>`;
      return s;
    },
    momScream(rand) {
      let s = rect(0, 0, 1080, 1920, "#ffe1e1") + speedLines(rand, 540, 960, "#e8443a", 64);
      s += mom("scream", "translate(540 1120) scale(1.55)");
      return s;
    },
    meNervous(rand) {
      let s = kitchen(rand) + tint("#0d1430", 0.15);
      s += me("fearSmile", "translate(540 1130) scale(1.55)", { kind: "darktee", light: "right" });
      return s;
    },
    momBrother(rand) {
      let s = kitchen(rand, true) + fridge(rand, 780, 400, 260, 860);
      s += mom("scared", "translate(420 1060) scale(0.95) rotate(-5)");
      s += G("translate(420 1060) scale(0.95) rotate(-5)", G("translate(-150 420) scale(1.3)", hand("open", L.CH.anne.skin)) + G("translate(150 420) scale(1.3)", hand("open", L.CH.anne.skin)));
      s += bust("cocuk", "tee", "scared", { t: "translate(760 1360) scale(0.5) rotate(8)" });
      s += pth("M 0,1560 L 1080,1560 L 1080,1920 L 0,1920 Z", "#7c8697", 8);
      return s;
    },
    fridgePhotos(rand) {
      let s = rect(0, 0, 1080, 1920, "#dfe3e8") + dots(0, 0, 1080, 1920, 0.05) + line("M 0,560 L 1080,560", 8) + line("M 960,140 L 960,500", 14) + line("M 960,700 L 960,1200", 14);
      s += photo(300, 330, -8, 1.05, "anne") + photo(740, 360, 6, 1.0, "cocuk") + photo(330, 900, 5, 1.05, "anne") + photo(720, 960, -6, 1.1, null) + photo(480, 1450, -3, 1.0, "cocuk");
      for (const [x, y] of [[180, 1300], [850, 1500]]) s += `<circle cx="${x}" cy="${y}" r="26" fill="#ffd84a" stroke="${INK}" stroke-width="6"/>`;
      return s;
    },
    photoClose(rand) {
      let s = rect(0, 0, 1080, 1920, "#1a1430") + speedLines(rand, 540, 960, "#2c2150", 56);
      s += photo(540, 980, -3, 3.0, "anne", true);
      return s + tint(VIOLET, 0.08);
    },
    meShock(rand) {
      let s = rect(0, 0, 1080, 1920, "#13224e") + speedLines(rand, 540, 960, "#1d3168", 60);
      s += me("terrified", "translate(540 1120) scale(1.6)", { kind: "darktee", light: "right" });
      return s + tint(BLUE, 0.08);
    },
    doorOpen(rand) {
      const rg = nid("rg");
      let s = rect(0, 0, 1080, 1920, "#4a3f52") + `<defs><radialGradient id="${rg}"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#ffd27a"/></radialGradient></defs>`;
      s += rect(250, 260, 580, 1360, `url(#${rg})`, 10) + pth("M 250,260 L 90,180 L 90,1700 L 250,1620 Z", "#7a5c48", 8) + `<circle cx="130" cy="960" r="18" fill="#e5b54a" stroke="${INK}" stroke-width="5"/>`;
      s += `<path d="M 250,1620 L 830,1620 L 1080,1920 L 0,1920 Z" fill="#ffd27a" opacity="0.4"/>`;
      s += twin("neutral", "translate(540 1100) scale(0.85)", { light: "left" }) + bag(300, 1550, 1.0) + bag(790, 1560, 0.95);
      return s;
    },
    twoInKitchen(rand) {
      let s = kitchen(rand, true) + tint(BLUE, 0.1, 0, 540) + tint(VIOLET, 0.12, 540, 540) + line("M 540,0 L 540,1920", 10);
      s += me("scared", "translate(290 1150) scale(0.8)", { kind: "darktee", e: { look: [14, 0] }, light: "right" });
      s += twin("calm", "translate(790 1150) scale(0.8)", { e: { look: [-14, 0] }, light: "left" });
      return s;
    },
    hug(rand) {
      let s = kitchen(rand) + tint(GOLD, 0.1);
      s += twin("calm", "translate(560 1000) scale(1.0)", { light: "left", e: { lid: 0.6 } });
      s += mom("relief", "translate(470 1200) scale(1.05) rotate(-6)") + tears("translate(470 1200) scale(1.05) rotate(-6)");
      s += G("translate(470 1200) scale(1.05) rotate(-6)", G("translate(250 360) rotate(-30) scale(1.2)", hand("open", L.CH.anne.skin)));
      return s;
    },
    overShoulder(rand, smile) {
      let s = rect(0, 0, 1080, 1920, smile ? "#26103e" : "#1a1838") + speedLines(rand, 560, 820, smile ? "#3a1a5e" : "#24224a", 54);
      s += twin(smile ? "creepy" : "neutral", "translate(600 980) scale(1.5)", { light: "left", e: smile ? {} : { look: [0, 0], lid: 0.25 } });
      // annenin başı ve omzu, ön planda arkadan
      s += G("translate(420 1660) scale(1.5)", pth("M -146,-50 C -170,60 -160,150 -132,182 L 132,182 C 160,150 170,60 146,-50 C 122,-190 -122,-190 -146,-50 Z", L.CH.anne.hair, 7) +
        pth("M -320,500 L -300,240 C -280,190 -200,170 -120,170 L 120,170 C 200,170 280,190 300,240 L 320,500 Z", "#e9d6b0", 7));
      return s + (smile ? tint(VIOLET, 0.1) : "");
    },
    twinWhisper(rand) {
      let s = rect(0, 0, 1080, 1920, "#1c0b30") + burst(560, 900, 420, 820, 16, "#2c1248", 8);
      s += head("biz", "whisper", { t: "translate(560 1000) scale(3.0)", lip: "twin", light: "left", e: { look: [0, 0] } });
      return s + tint(VIOLET, 0.12);
    },
    twinGrin(rand) {
      let s = rect(0, 0, 1080, 1920, "#1c0b30") + burst(560, 900, 420, 820, 16, "#3a1258", 8);
      s += head("biz", "creepy", { t: "translate(560 1000) scale(3.0)", lip: "twin", light: "left" });
      return s + tint(VIOLET, 0.14);
    },
  };
  const over = P.overShoulder; delete P.overShoulder;
  P.hugLook = (r) => over(r, false);
  P.hugSmile = (r) => over(r, true);
  Object.assign(L.PANELS, P);
})();
