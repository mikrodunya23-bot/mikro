/* Part 5 — "The Glass Works Both Ways". Main (lip "me") keeps his eyes shut almost the whole episode.
 * The twin (lip "twin") speaks from every mirror; the real you from tomorrow (lip "tom") whispers through a crack. */
(function () {
  const L = Comic.lib, { INK, G, pth, line, rect, dots, nid, head, bust, hand, speedLines, burst } = L;
  const VIOLET = "#b05cff", CYAN = "#5fe0ff", BLUE = "#3fa8ff";
  const me = (expr, t, o = {}) => bust("biz", "darktee", expr, Object.assign({ t, lip: "me" }, o));
  const tint = (col, op, x = 0, w = 1080, y = 0, h = 1920) => rect(x, y, w, h, col, 0, `opacity="${op}"`);
  const scars = line("M -86,22 Q -50,40 -16,24", 6, "#7a4a86") + line("M 16,24 Q 50,40 86,22", 6, "#7a4a86") + line("M 62,52 L 96,90", 5, "#c0394d") + line("M 70,48 L 104,84", 3, "#c0394d");
  const cracks = (op = 1) => `<g opacity="${op}">` + line("M 540,0 L 500,420 L 600,700 L 520,1000 L 640,1400 L 580,1920", 6, "#e8f8ff") + line("M 500,420 L 260,520", 5, "#e8f8ff") + line("M 600,700 L 880,640", 5, "#e8f8ff") + line("M 520,1000 L 300,1180", 5, "#e8f8ff") + line("M 640,1400 L 900,1500", 5, "#e8f8ff") + `</g>`;

  const P = {
    dontLook(rand) {
      let s = rect(0, 0, 1080, 1920, "#020205");
      const words = [[540, 640, 150, -6, 1], [540, 960, 190, 4, 0.8], [540, 1300, 240, -3, 0.6]];
      for (const [x, y, fs, r, op] of words) s += `<text x="${x}" y="${y}" text-anchor="middle" font-family="Bangers" font-size="${fs}" fill="#e83b2e" opacity="${op}" stroke="${INK}" stroke-width="10" paint-order="stroke" transform="rotate(${r} ${x} ${y})">DON'T LOOK</text>`;
      return s;
    },
    eyesShut(rand) {
      let s = rect(0, 0, 1080, 1920, "#0c0c1e") + speedLines(rand, 540, 900, "#16163a", 70);
      s += head("biz", "shut", { t: "translate(540 1000) scale(3.1)", lip: "me", light: "right" });
      for (const [x, y] of [[170, 700], [910, 760], [880, 1240]]) s += pth(`M ${x},${y} q 12,30 0,44 q -12,-14 0,-44 Z`, "#bcd6ff", 5);   // ter
      return s;
    },
    heartbeat(rand) {
      let s = rect(0, 0, 1080, 1920, "#1a0610") + burst(540, 920, 300, 560, 14, "#3a0a1c", 8);
      s += pth("M 540,1240 C 220,1000 220,640 420,640 C 490,640 530,690 540,730 C 550,690 590,640 660,640 C 860,640 860,1000 540,1240 Z", "#e83b2e", 12);
      s += line("M 430,720 Q 380,760 380,840", 10, "#ff9ab0");
      return s + `<text x="540" y="470" text-anchor="middle" font-family="Bangers" font-size="150" fill="#ffd84a" stroke="${INK}" stroke-width="10" paint-order="stroke" transform="rotate(-6 540 470)">THUMP! THUMP!</text>`;
    },
    wallsTalk(rand) {
      // her aynada ikiz konuşuyor (hepsinin ağzı birlikte hareket eder)
      let s = rect(0, 0, 1080, 1920, "#14102a");
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
        const x = 40 + c * 340, y = 60 + r * 450;
        s += rect(x, y, 320, 420, "#3a3a7a", 8) + rect(x + 14, y + 14, 292, 392, "#5a5aa8", 0);
        s += G(`translate(${x + 160} ${y + 230}) scale(0.5)`, head("biz", "sneer", { lip: "twin" })) + line(`M ${x + 40},${y + 60} L ${x + 120},${y + 30}`, 6, "#ffffff", 'opacity="0.5"');
      }
      return s + tint(VIOLET, 0.14);
    },
    twinMirror(rand) {
      let s = rect(0, 0, 1080, 1920, "#100a22") + rect(60, 160, 960, 1600, "#2a2458", 12);
      const c = nid("m");
      s += `<defs><clipPath id="${c}"><rect x="72" y="172" width="936" height="1576"/></clipPath></defs><g clip-path="url(#${c})">${rect(72, 172, 936, 1576, "#3a3478")}`;
      s += bust("biz", "hoodie", "sneer", { t: "translate(540 1060) scale(1.5)", lip: "twin", light: "left" }) + tint(VIOLET, 0.16) + line("M 140,260 L 360,200", 10, "#ffffff", 'opacity="0.35"') + `</g>`;
      return s;
    },
    feelGlass(rand) {
      let s = rect(0, 0, 1080, 1920, "#0a1022") + rect(0, 0, 1080, 1920, "#5a7ac0", 0, 'opacity="0.18"');
      for (let i = 0; i < 9; i++) s += line(`M ${80 + i * 120},0 L ${40 + i * 120},1920`, 4, "#9fc4ff", 'opacity="0.18"');
      s += G("translate(380 900) scale(2.6) rotate(-6)", hand("open", L.CH.biz.skin)) + G("translate(720 1060) scale(2.6) rotate(8)", hand("open", L.CH.biz.skin));
      for (const [x, y] of [[300, 1060], [640, 1220]]) s += `<ellipse cx="${x}" cy="${y}" rx="120" ry="40" fill="#cfe4ff" opacity="0.25"/>`;   // camda buğu
      return s + line("M 200,1500 Q 540,1450 900,1520", 6, "#cfe4ff", 'opacity="0.5" stroke-dasharray="20 20"');
    },
    crack(rand) {
      let s = rect(0, 0, 1080, 1920, "#060c1a") + speedLines(rand, 560, 900, "#0c1830", 60);
      s += line("M 560,300 L 520,700 L 600,900 L 540,1300 L 620,1700", 12, CYAN) + line("M 520,700 L 340,780", 8, CYAN) + line("M 600,900 L 800,860", 8, CYAN);
      s += line("M 560,300 L 520,700 L 600,900 L 540,1300 L 620,1700", 4, "#ffffff");
      s += G("translate(470 1000) scale(2.4) rotate(-90)", hand("point", L.CH.biz.skin));
      return s;
    },
    peek(rand) {
      // çatlağın içinden yarınki senin gözü
      let s = rect(0, 0, 1080, 1920, "#03060e");
      const c = nid("pk");
      s += `<defs><clipPath id="${c}"><path d="M 470,0 L 640,0 L 560,520 L 700,900 L 560,1400 L 660,1920 L 440,1920 L 500,1400 L 380,900 L 520,520 Z"/></clipPath></defs>`;
      s += `<g clip-path="url(#${c})">${rect(0, 0, 1080, 1920, "#0e2a40")}${G("translate(540 960) scale(4.4)", head("biz", "tired", { lip: "tom", light: "left" }) + scars)}${tint(CYAN, 0.22)}</g>`;
      return s + pth("M 470,0 L 640,0 L 560,520 L 700,900 L 560,1400 L 660,1920 L 440,1920 L 500,1400 L 380,900 L 520,520 Z", "none", 8, 'fill="none" stroke="#e8f8ff"');
    },
    tomTalk(rand) {
      let s = rect(0, 0, 1080, 1920, "#08182a") + burst(540, 920, 420, 820, 16, "#0e2840", 8);
      s += G("translate(540 1020) scale(2.9)", head("biz", "scared", { lip: "tom", light: "left" }) + scars);
      return s + tint(CYAN, 0.14) + cracks(0.85);
    },
    tomShout(rand) {
      let s = rect(0, 0, 1080, 1920, "#0a2238") + speedLines(rand, 540, 960, "#123a5a", 80);
      s += G("translate(540 1020) scale(2.9)", head("biz", "shout", { lip: "tom", light: "left" }) + scars);
      return s + tint(CYAN, 0.12) + cracks(0.9);
    },
    determined(rand) {
      let s = rect(0, 0, 1080, 1920, "#0e1230") + speedLines(rand, 540, 960, "#1a1e48", 50);
      s += me("shut", "translate(540 1120) scale(1.6)", { light: "right" });
      return s + tint(BLUE, 0.06);
    },
    meTalk(rand) {
      let s = rect(0, 0, 1080, 1920, "#121a40") + dots(0, 0, 1080, 1920, 0.08, true);
      s += me("shutTalk", "translate(540 1120) scale(1.6)", { light: "right" });
      return s;
    },
    footsteps(rand) {
      let s = rect(0, 0, 1080, 1920, "#0b0a18") + pth("M 0,900 L 1080,900 L 1080,1920 L 0,1920 Z", "#1a1830", 0);
      for (let i = 0; i < 8; i++) s += line(`M ${i * 160 - 200},1920 L ${540 + (i - 3.5) * 40},900`, 4, "#2a2848");
      const shoe = (x, y, sc) => G(`translate(${x} ${y}) scale(${sc})`, pth("M -60,-140 L 30,-140 L 40,-30 C 120,-20 150,10 150,40 L -70,40 Z", "#16121c", 6) + rect(-70, 30, 222, 22, "#3a3a4a", 5) + rect(-60, -260, 90, 130, "#2a2c40", 6));
      s += shoe(400, 1250, 1.1) + shoe(680, 1500, 1.5);
      for (const [x, y, r, fs] of [[260, 520, -8, 110], [800, 700, 6, 130]]) s += `<text x="${x}" y="${y}" text-anchor="middle" font-family="Bangers" font-size="${fs}" fill="#cfd6ff" stroke="${INK}" stroke-width="8" paint-order="stroke" transform="rotate(${r} ${x} ${y})">STEP...</text>`;
      return s;
    },
    closer(rand) {
      // ikiz, gözleri kapalı ana karakterin hemen önünde
      let s = rect(0, 0, 1080, 1920, "#0e0a20") + tint(VIOLET, 0.08, 540, 540) + tint(BLUE, 0.06, 0, 540);
      s += me("shutFear", "translate(330 1180) scale(1.25)", { light: "right" });
      s += bust("biz", "hoodie", "neutral", { t: "translate(880 1060) scale(1.35)", lip: "twin", light: "left", e: { look: [-14, 0] } });
      return s;
    },
    breath(rand) {
      let s = rect(0, 0, 1080, 1920, "#08060f");
      s += head("biz", "shutFear", { t: "translate(330 1000) scale(2.6)", lip: "me", light: "right" });
      s += head("biz", "neutral", { t: "translate(1000 900) scale(2.6)", lip: "twin", light: "left", e: { look: [-16, 0], lid: 0.35 } });
      for (let i = 0; i < 3; i++) s += line(`M ${720 - i * 30},${960 + i * 40} q -40,-20 -80,0 q -40,20 -80,0`, 6, "#cfd6ff", 'opacity="0.7"');
      return s + tint(VIOLET, 0.06);
    },
    deal(rand) {
      let s = rect(0, 0, 1080, 1920, "#1a0a2e") + burst(540, 900, 420, 820, 16, "#2c1248", 8);
      s += head("biz", "creepy", { t: "translate(540 1000) scale(3.0)", lip: "twin", light: "left" });
      return s + tint(VIOLET, 0.14);
    },
    eyesOpen(rand) {
      // gözler açılır: iki göz bebeğinde iki yansıma
      let s = rect(0, 0, 1080, 1920, "#ffffff") + speedLines(rand, 540, 960, "#e0e6ff", 90);
      s += G("translate(540 1000) scale(4.2)", head("biz", "terrified", { lip: "me", light: "right" }));
      s += rect(0, 0, 1080, 560, "#06060f") + rect(0, 1380, 1080, 540, "#06060f") + line("M 0,560 L 1080,560", 14) + line("M 0,1380 L 1080,1380", 14);
      return s;
    },
  };
  Object.assign(L.PANELS, P);
})();
