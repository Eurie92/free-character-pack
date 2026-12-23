// Hulaan ang Tunog: three animals run a sound guessing game. Listen, guess, reveal.
export default {
  slug: "hulaan-tunog", name: "Hulaan ang Tunog", line: "Isang tunog. Tatlong segundo. Sino ang may gawa?",
  color: "#e8862e",
  cast: [
    { id: "tilaok", name: "Tilaok", role: "Maingay na host", kind: "animal", build: "adult", skin: "#e2652f", mood: "happy",
      animal: { snout: "beak", snoutColor: "#f6c445", tail: "feathers", tailColor: "#1f7f86" }, face: { cheeks: false, eyes: "big" }, shoes: { style: "claws", color: "#f2b632" },
      custom: {
        headBack: (m, { cut }) => [[-0.5, -0.98, 50], [-0.2, -1.22, 60], [0.18, -1.3, 64], [0.54, -1.04, 54]].map(([u, v, r]) => cut.oval(...m.P(u, v), r * m.s, r * 1.15 * m.s, "#c9263a")),
        front: (m, { cut }) => [
          cut.path(`M${m.cx - 118},${m.T(0.02)}Q${m.cx},${m.T(-0.12)} ${m.cx + 118},${m.T(0.02)}L${m.cx + 130},${m.T(0.36)}L${m.cx + 84},${m.T(0.27)}L${m.cx + 48},${m.T(0.5)}L${m.cx},${m.T(0.32)}L${m.cx - 48},${m.T(0.5)}L${m.cx - 84},${m.T(0.27)}L${m.cx - 130},${m.T(0.36)}Z`, "#f6c445"),
          cut.poly([[m.cx, m.T(0.2)], [m.cx - 74, m.T(0.1)], [m.cx - 74, m.T(0.31)]], "#1f7f86"), cut.poly([[m.cx, m.T(0.2)], [m.cx + 74, m.T(0.1)], [m.cx + 74, m.T(0.31)]], "#1f7f86"), cut.oval(m.cx, m.T(0.205), 18, 20, "#fff3cf"), ...[-1, 1].map((k) => cut.oval(m.cx + k * 24, m.T(0.02), 25, 48, "#c9263a"))],
      } },
    { id: "kokak", name: "Kokak", role: "Siguradong mali", kind: "animal", build: "wide", skin: "#6fae45", mood: "shock", headSize: 0.94,
      animal: { belly: "#e3edb0" }, face: { eyes: "big", eyeGap: 98, noBrows: true, mouthY: 104, cheeks: false }, shoes: { style: "none" },
      custom: {
        head: (m, { cut, ink, dark }) => [cut.oval(...m.P(-0.62, -0.24), 76 * m.s, 82 * m.s, "#6fae45"), cut.oval(...m.P(0.62, -0.24), 76 * m.s, 82 * m.s, "#6fae45"), cut.oval(...m.P(0, 0.42), 228 * m.s, 128 * m.s, "#6fae45"), ink.oval(...m.P(0, 0.02), 120 * m.s, 56 * m.s, "#6fae45"), ...(m.back ? [] : [ink.oval(...m.P(-0.07, 0.24), 6 * m.s, 6 * m.s, dark("#6fae45", 0.5)), ink.oval(...m.P(0.13, 0.24), 6 * m.s, 6 * m.s, dark("#6fae45", 0.5))])],
        hat: (m, { cut, ink }) => [
          cut.path(`M${m.P(-0.95, -0.72)}Q${m.P(-0.5, -1.28)} ${m.P(0.1, -1.18)}Q${m.P(0.75, -1.2)} ${m.P(1.02, -0.7)}Q${m.P(0.5, -0.84)} ${m.P(0.14, -0.74)}Q${m.P(-0.4, -0.86)} ${m.P(-0.95, -0.72)}Z`, "#2f7d4f"), ink.line(`M${m.P(-0.7, -0.84)}Q${m.P(0, -1.12)} ${m.P(0.8, -0.82)}`, "#8cc79a", 8 * m.s),
          ...[-0.32, 0.32, 0].map((d) => cut.path(`M${m.P(0.1 + d * 0.3, -1.04)}Q${m.P(0.1 + d * 1.5 - 0.2, -1.34)} ${m.P(0.1 + d * 1.6, -1.6 + Math.abs(d) * 0.5)}Q${m.P(0.1 + d * 1.5 + 0.2, -1.34)} ${m.P(0.1 + d * 0.3, -1.04)}Z`, "#f08fb0"))],
      } },
    { id: "ngiyaw", name: "Ngiyaw", role: "Taga-play ng tunog", kind: "animal", build: "kid", skin: "#8d84b5", mood: "smug", headSize: 1.08,
      animal: { ears: "point", inner: "#f3b6c0", snout: "muzzle", snoutColor: "#efe9f7", tail: "thin", belly: "#efe9f7" }, face: { eyes: "big", cheeks: "#f08fb0" }, shoes: { style: "none" },
      hat: { style: "headset", color: "#2a2440", accent: "#f6c445" },
      custom: { hat: (m, { cut, ink }) => [...[-1.12, 1.12].flatMap((u) => [cut.oval(...m.P(u, 0.08), 58 * m.s, 74 * m.s, "#f6c445"), ink.oval(...m.P(u, 0.08), 32 * m.s, 46 * m.s, "#2a2440")]), ink.line(`M${m.P(-0.2, -0.86)}L${m.P(-0.14, -0.6)}M${m.P(0, -0.9)}L${m.P(0, -0.56)}M${m.P(0.2, -0.86)}L${m.P(0.14, -0.6)}`, "#5d5487", 13 * m.s)] } },
  ],
  places: [
    { id: "farm", name: "Bukid", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#c3e7e6"), cut.oval(830, 400, 90, 90, "#f9d768"), ink.box(130, 390, 250, 54, 27, "#eef8f3"), ink.box(200, 350, 130, 70, 35, "#eef8f3"),
      cut.path("M-20,960Q200,640 470,900Q700,620 1100,900V1300H-20Z", "#8cc0a0"), cut.path("M-20,1060Q360,900 1100,1040V1400H-20Z", "#a9c95a"), ink.line("M0,1130Q400,1010 1080,1120M0,1200Q420,1090 1080,1195", "#7fa53f", 14),
      cut.box(150, 960, 20, 260, 6, "#7a4a2f"), cut.box(390, 960, 20, 260, 6, "#7a4a2f"), cut.box(120, 800, 320, 190, 10, "#d29a5b"), ink.box(230, 840, 100, 90, 8, "#6b3f2c"), ink.line("M160,820V970M200,820V970M360,820V970M400,820V970", "#b57c42", 10), cut.path("M60,830L280,610L500,830Q280,790 60,830Z", "#a8733c"), ink.line("M150,790L270,670M410,790L290,670M280,780V680", "#7f5428", 9),
      cut.path("M880,1290Q900,980 860,720L895,715Q945,980 925,1290Z", "#9a6a43"), ...[[-190, 10], [-140, -110], [20, -160], [160, -90], [180, 40]].map(([x, y]) => cut.path(`M878,725Q${878 + x * 0.6},${725 + y - 50} ${878 + x},${725 + y + 40}Q${878 + x * 0.5},${725 + y * 0.5 + 30} 878,725Z`, "#3f8f55")), cut.oval(862, 748, 26, 28, "#7a4a2f"), cut.oval(905, 752, 26, 28, "#8a5535"),
      ink.box(0, 1360, 1080, 560, 0, "#d9b36c"), cut.path("M-20,1370Q270,1320 540,1362T1100,1350V1420Q540,1400 -20,1430Z", "#8bb14a"),
      ...[40, 230, 820, 1000].map((x) => cut.box(x, 1200, 36, 190, 10, "#b57c42")), cut.box(-20, 1240, 320, 28, 10, "#c98d50"), cut.box(790, 1240, 320, 28, 10, "#c98d50"),
      ink.line("M160,1560l24,-40l22,40M850,1640l24,-40l22,40M520,1760l24,-40l22,40", "#b58f47", 12)] },
    { id: "forest", name: "Gubat", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#cfe8b8"), ink.path("M420,0H760L860,1360H260Z", "#e4f3c8"), ...[[240, 60, "#9dc48c"], [690, 70, "#9dc48c"], [860, 56, "#93bb84"]].map(([x, w, c]) => ink.box(x, 0, w, 1340, 10, c)), ink.path("M0,1180Q270,1080 540,1170T1080,1140V1400H0Z", "#8fbd74"),
      cut.path("M-40,0H150Q130,700 190,1300Q230,1380 290,1410H-40Z", "#7a5238"), ink.line("M60,200Q50,600 90,980M110,480Q110,760 130,900", "#5f3d2a", 14), cut.oval(70, 640, 42, 56, "#4a2f22"),
      cut.path("M940,0H1120V1410H830Q900,1340 920,1240Q960,700 940,0Z", "#8a5f40"), ink.line("M1010,260Q1000,640 990,1080", "#6b4830", 14), cut.path("M960,820Q840,800 800,720L826,700Q880,770 968,770Z", "#8a5f40"), cut.oval(796, 690, 60, 42, "#4f9a55"),
      cut.path("M-20,-20H1100V190Q1000,270 900,190Q800,290 690,200Q580,270 470,190Q360,290 260,210Q130,300 -20,220Z", "#3f8a4e"), cut.path("M-20,-20H1100V100Q960,180 840,90Q700,180 560,90Q400,180 270,100Q120,180 -20,110Z", "#2f7242"),
      ink.line("M330,220Q360,420 320,560M770,220Q730,360 770,470", "#5a9a4c", 12), ...[[330, 340], [345, 450], [752, 330], [752, 420]].map(([x, y]) => cut.oval(x, y, 24, 14, "#5fae58")),
      ink.box(0, 1370, 1080, 550, 0, "#8a9b4e"), cut.path("M-20,1390Q260,1330 540,1385T1100,1370V1450Q540,1430 -20,1460Z", "#6f9a45"),
      cut.box(232, 1330, 30, 80, 12, "#f7ead0"), cut.path("M180,1345Q190,1260 247,1260Q304,1260 314,1345Z", "#d8483f"), ink.oval(225, 1310, 12, 10, "#fffaf0"), ink.oval(268, 1300, 12, 10, "#fffaf0"),
      ...[820, 870, 920].map((x, i) => cut.path(`M${x},1420Q${x - 50 + i * 40},1330 ${x - 80 + i * 70},1270Q${x + 20 + i * 20},1320 ${x + 34},1420Z`, i % 2 ? "#5fae58" : "#4f9a55")), ink.oval(420, 1620, 60, 16, "#76873f"), ink.oval(740, 1720, 80, 18, "#76873f")] },
  ],
  props: [
    { id: "itlog", name: "Mystery na itlog", size: 0.42, grip: [300, 520], draw: ({ cut, ink }) => [cut.path("M300,50C430,50 490,240 490,360C490,480 410,560 300,560C190,560 110,480 110,360C110,240 170,50 300,50Z", "#fbe9c8"), ink.oval(220, 270, 32, 26, "#e8862e"), ink.oval(380, 210, 24, 20, "#1f7f86"), ink.oval(370, 440, 36, 28, "#e8862e"), ink.oval(210, 440, 22, 18, "#1f7f86"), ink.line("M250,330L285,365L315,325L350,360", "#a8733c", 12)] },
    { id: "tambol", name: "Tambol", size: 0.55, grip: [300, 500], draw: ({ cut, ink }) => [cut.path("M90,220V450Q300,570 510,450V220Z", "#d8483f"), ink.line("M100,260L190,490L300,290L410,490L500,260", "#fbe9c8", 14), cut.path("M85,430Q300,550 515,430V475Q300,575 85,475Z", "#f6c445"), cut.oval(300, 215, 215, 80, "#f6c445"), cut.oval(300, 208, 185, 62, "#fffaf0"), ink.line("M150,60L285,195M455,50L330,195", "#a8733c", 20), cut.oval(148, 58, 26, 26, "#1f7f86"), cut.oval(457, 50, 26, 26, "#1f7f86")] },
    { id: "karatula", name: "Blankong karatula", size: 0.62, grip: [300, 510], draw: ({ cut, ink }) => [cut.box(280, 300, 40, 280, 10, "#a8733c"), cut.box(50, 40, 500, 330, 30, "#1f7f86"), cut.box(82, 72, 436, 266, 18, "#fffaf0"), ...[[70, 60], [530, 60], [70, 350], [530, 350]].map(([x, y]) => ink.oval(x, y, 9, 9, "#f6c445"))] },
  ],
};
