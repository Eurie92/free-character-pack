// Sino ang Tatawid?: three tempers, one crossing, viewers pick a winner before the end. Fiction, cartoon places only, no stunts to copy.
export default {
  slug: "sino-tatawid", name: "Sino ang Tatawid?", line: "Isang tawiran. Tatlong ugali. Isa lang ang makakarating.",
  color: "#4c9a5b",
  cast: [
    { id: "tiyaga", name: "Tiyaga", role: "Mabagal pero hindi tumitigil", build: "elder", skin: "#fffdf6", brown: "#9a6240", mood: "neutral",
      hair: { style: "lowbun", color: "#d9d5dc" }, hat: { style: "straw", color: "#e6c36a", accent: "#4c9a5b" }, face: { wrinkles: true, brows: "#d9d5dc" },
      top: { style: "longsleeve", color: "#4c9a5b", accent: "#f3e3a0" }, bottom: { style: "pants", color: "#6b4a33" }, shoes: { style: "boots", color: "#3a2a26" },
      custom: { over: (m, { cut, ink }) => { const y = m.T(0.52); return [ink.line(`M${m.cx - 104},${m.T(0.02)}Q${m.cx + 20},${m.T(0.5)} ${m.cx + 60},${y + 60}`, "#c9995a", 30), ...[[0, "#c9995a"], [26, "#e3bb7d"], [52, "#c9995a"]].map(([d, c]) => ink.line(`M${m.cx + 40 - 96 + d},${y + 70}a${96 - d},${110 - d} 0 1 0 ${2 * (96 - d)},0a${96 - d},${110 - d} 0 1 0 ${-2 * (96 - d)},0`, c, 24)), cut.box(m.cx + 14, y - 62, 52, 60, 12, "#a87a40")]; } } },
    { id: "yabang", name: "Yabang", role: "Mabilis magsalita, mabilis mahulog ang plano", build: "tall", skin: "#fffdf6", brown: "#d09a68", mood: "smug",
      hair: { style: "side", color: "#3a1f1c" }, face: { browW: 16 },
      top: { style: "jacket", color: "#d8483f", accent: "#ffd23f" }, bottom: { style: "pants", color: "#fbf4e6" }, shoes: { style: "boots", color: "#ffd23f" },
      extras: [{ style: "belt", color: "#3a1f1c", accent: "#ffd23f" }],
      custom: {
        back: (m, { cut }) => [cut.path(`M${m.cx - 100},${m.T(-0.04)}H${m.cx + 100}Q${m.cx + 250},${m.T(0.6)} ${m.cx + 420},${m.T(0.98)}L${m.cx + 330},${m.T(1.08)}L${m.cx + 340},${m.T(1.34)}L${m.cx + 210},${m.T(1.24)}L${m.cx + 130},${m.T(1.46)}Q${m.cx - 60},${m.T(1.3)} ${m.cx - 190},${m.T(1.4)}Q${m.cx - 170},${m.T(0.6)} ${m.cx - 100},${m.T(-0.04)}Z`, "#ffd23f")],
        front: (m, { cut, ink }) => [cut.star(m.cx, m.T(0.42), 72, "#ffd23f"), ink.star(m.cx, m.T(0.42), 40, "#d8483f")],
        hat: (m, { cut, ink }) => [cut.path(`M${m.P(-0.98, -0.42)}Q${m.P(-1.3, -1.3)} ${m.P(-0.4, -1.6)}Q${m.P(0.7, -2.1)} ${m.P(1.6, -1.5)}Q${m.P(1.95, -1.0)} ${m.P(1.36, -0.76)}Q${m.P(1.5, -1.16)} ${m.P(1.0, -1.02)}Q${m.P(0.8, -0.5)} ${m.P(-0.98, -0.42)}Z`, "#3a1f1c"), ink.line(`M${m.P(-0.6, -0.9)}Q${m.P(0.2, -1.6)} ${m.P(1.3, -1.34)}M${m.P(-0.4, -0.72)}Q${m.P(0.2, -1.26)} ${m.P(0.9, -1.2)}`, "#8c4a3a", 13)],
      } },
    { id: "tamad", name: "Tamad", role: "Laging may shortcut, laging inaantok", build: "adult", skin: "#fffdf6", brown: "#7d4b30", mood: "suspicious",
      hair: { style: "short", color: "#1f1720" }, face: { noBrows: true },
      top: { style: "hoodie", color: "#4a73c4", accent: "#f3ead8" }, bottom: { style: "shorts", color: "#28406f" }, shoes: { style: "tsinelas", color: "#ef8a9a" },
      custom: {
        back: (m, { cut, ink }) => [cut.box(130, 540, 740, 150, 60, "#e6c36a"), ...[190, 290, 660, 760].map((x, i) => ink.box(x, 544, 44, 142, 0, i % 2 ? "#4c9a5b" : "#c2455a")), cut.oval(862, 615, 34, 72, "#c9995a"), ink.oval(862, 615, 18, 42, "#8a6a34"), ink.oval(862, 615, 9, 24, "#e6c36a"), ink.line("M360,536V694M640,536V694", "#6b4a33", 16)],
        hat: (m, { cut, ink }) => [cut.path(`M${m.P(-1.08, -0.46)}Q${m.P(-0.9, -1.9)} ${m.P(0.3, -1.74)}Q${m.P(1.5, -1.6)} ${m.P(1.66, -0.3)}Q${m.P(1.2, -1.0)} ${m.P(1.08, -0.46)}Z`, "#8fb4ee"), ink.line(`M${m.P(-0.72, -1.14)}Q${m.P(0.1, -1.36)} ${m.P(1.04, -1.0)}M${m.P(-0.3, -1.56)}Q${m.P(0.4, -1.6)} ${m.P(1.28, -1.16)}`, "#fffaf0", 17), cut.path(`M${m.P(-1.14, -0.72)}Q${m.P(0, -0.94)} ${m.P(1.14, -0.72)}L${m.P(1.12, -0.4)}Q${m.P(0, -0.62)} ${m.P(-1.12, -0.4)}Z`, "#fffaf0"), cut.oval(...m.P(1.66, -0.22), 40, 40, "#fffaf0")],
      } },
  ],
  places: [
    { id: "broken-bridge", name: "Sirang tulay", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#bfe3ea"), ink.oval(820, 340, 90, 90, "#fff0b8"), ink.path("M0,720L220,430L420,680L640,380L900,700L1080,560V1100H0Z", "#9cc3c9"), ink.path("M0,840L170,680L400,860L640,700L860,860L1080,740V1200H0Z", "#7fae9c"),
      ink.oval(220, 380, 130, 34, "#ffffff"), ink.oval(310, 356, 90, 34, "#ffffff"), ink.box(0, 940, 1080, 500, 0, "#4d8c86"), ink.path("M390,940H690Q640,1100 760,1440H300Q440,1100 390,940Z", "#7fd0dc"), ink.line("M450,1040q40,-22 80,0t80,0M420,1180q50,-26 100,0t100,0M400,1310q60,-28 120,0t120,0", "#d4f3f6", 11),
      cut.path("M-20,880H230L270,960L226,1080L262,1220L210,1440H-20Z", "#a9764a"), cut.path("M1100,880H850L812,960L856,1080L820,1220L868,1440H1100Z", "#a9764a"), cut.path("M-20,850H236l-10,50q-40,34 -80,0q-40,34 -80,0q-40,30 -86,0Z", "#5fa65c"), cut.path("M1100,850H844l10,50q40,34 80,0q40,34 80,0q40,30 86,0Z", "#5fa65c"),
      cut.box(150, 660, 34, 210, 8, "#6b4a33"), cut.box(206, 680, 34, 196, 8, "#6b4a33"), cut.box(896, 660, 34, 210, 8, "#6b4a33"), cut.box(840, 680, 34, 196, 8, "#6b4a33"),
      ink.line("M168,700Q540,900 912,700M224,850Q540,1010 856,850", "#8a6a34", 14), ink.line("M300,758V880M400,790V906M680,790V906M780,758V880", "#8a6a34", 8),
      ...[[250, 850, 8], [320, 878, 6], [390, 900, 4], [660, 900, -4], [780, 862, -8]].map(([x, y, d]) => cut.poly([[x, y], [x + 54, y + d], [x + 52, y + d + 30], [x - 2, y + 30]], "#c98f55")), cut.poly([[470, 960], [500, 1010], [474, 1026], [444, 976]], "#c98f55"),
      cut.path("M-20,1370Q200,1330 540,1360T1100,1350V1940H-20Z", "#6fb562"), ink.path("M-20,1450Q300,1410 600,1440T1100,1430V1940H-20Z", "#8a5f3c"), ink.oval(180, 1600, 60, 22, "#744d30"), ink.oval(820, 1700, 80, 26, "#744d30"), cut.path("M60,1370q-10,-60 40,-100q10,60 0,100q40,-60 80,-60q-10,50 -50,66Z", "#3f8a50")] },
    { id: "mountain-trail", name: "Bundok", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#ffd9b0"), ink.oval(270, 420, 110, 110, "#fff3cf"), ink.path("M0,860L260,560L470,800L760,520L1080,820V1300H0Z", "#e0a98f"),
      cut.path("M-40,1400L380,560Q560,300 700,560L1120,1400Z", "#7a9b6a"), cut.path("M380,560Q560,300 700,560L650,640L590,590L530,660L470,600L410,650Z", "#a9c48f"),
      ink.line("M640,1360C980,1290 860,1190 600,1170S220,1090 420,1000S820,960 680,870S440,800 500,730S590,660 556,600", "#e8c98f", 36), ink.line("M640,1360C980,1290 860,1190 600,1170S220,1090 420,1000S820,960 680,870S440,800 500,730", "#c9a468", 6),
      ink.line("M480,452V330M610,452V330M464,336H626", "#6b4a33", 16), cut.path("M516,410q4,-54 30,-54t30,54l12,16h-84Z", "#f2b632"), ink.oval(546, 430, 9, 9, "#6b4a33"),
      ink.oval(140, 730, 150, 40, "#ffffff"), ink.oval(230, 704, 90, 38, "#ffffff"), ink.oval(930, 640, 140, 38, "#ffffff"), ink.oval(850, 616, 80, 34, "#ffffff"),
      ...[[90, 1180, 1.2], [220, 1290, 1], [960, 1160, 1.2], [860, 1290, 0.9], [330, 1160, 0.6], [760, 1060, 0.6]].flatMap(([x, y, s]) => [cut.box(x - 12 * s, y, 24 * s, 90 * s, 4, "#6b4a33"), cut.path(`M${x - 80 * s},${y + 14 * s}L${x},${y - 150 * s}L${x + 80 * s},${y + 14 * s}Z`, "#3f8a50"), cut.path(`M${x - 60 * s},${y - 66 * s}L${x},${y - 200 * s}L${x + 60 * s},${y - 66 * s}Z`, "#56a862")]),
      cut.path("M-20,1380Q300,1330 560,1370T1100,1350V1940H-20Z", "#c99a62"), ink.line("M120,1560h90M480,1660h110M830,1540h80M260,1780h70M760,1800h110", "#aa7d49", 13), cut.path("M900,1420l30,-70h90l44,70Z", "#9a938c"), cut.path("M20,1430l24,-50h66l30,50Z", "#9a938c")] },
  ],
  props: [
    { id: "rope-coil", name: "Lubid", size: 0.55, grip: [300, 110], draw: ({ cut, ink }) => [...[[0, "#a87a40"], [44, "#e3bb7d"], [88, "#c9995a"]].map(([d, c]) => ink.line(`M${90 + d},320a${210 - d},${220 - d} 0 1 0 ${2 * (210 - d)},0a${210 - d},${220 - d} 0 1 0 ${-2 * (210 - d)},0`, c, 40)), cut.box(262, 70, 76, 150, 20, "#8a5a2c"), ink.line("M266,110h68M266,146h68M266,182h68", "#c9995a", 10), ink.line("M400,500q60,20 100,60", "#c9995a", 34)] },
    { id: "loose-plank", name: "Tabla", size: 0.7, grip: [240, 370], draw: ({ cut, ink }) => [cut.path("M50,440L440,60L484,86L470,120L540,150L150,540L120,500L84,506Z", "#c98f55"), ink.line("M120,440L300,266M340,226L440,130M180,480L400,266M430,236L490,176", "#9a6534", 9), ink.path("M286,330q30,-34 44,-10q0,34 -44,10Z", "#7a4a28"), ink.oval(130, 460, 11, 11, "#5a5560"), ink.oval(460, 126, 11, 11, "#5a5560")] },
    { id: "finish-bell", name: "Kampana sa dulo", size: 0.5, grip: [300, 60], draw: ({ cut, ink }) => [cut.box(60, 40, 480, 46, 14, "#7a4a28"), ink.line("M300,86V150", "#8a6a34", 26), cut.oval(300, 520, 40, 40, "#7a4a28"), cut.path("M300,140q110,10 120,150q10,120 80,170v44H100v-44q70,-50 80,-170q10,-140 120,-150Z", "#e0a22e"), ink.line("M130,470H470M196,330H404", "#b57a17", 15), ink.line("M238,200q-22,40 -26,90", "#fff0b8", 18)] },
  ],
};
