// Mito ng Mundo: very old stories, played by three invented people. The sky king is made up; the plots come from old public-domain books.
const GOLD = "#f2b632", STONE = "#f7efe4";
export default {
  slug: "mito-mundo", name: "Mito ng Mundo", line: "Libong taon na ang kuwento. Ang kalat, parang kahapon lang.",
  color: "#6a54b5",
  cast: [
    { id: "don-ulap", name: "Don Ulap", role: "Hari ng langit na bilib sa sarili", build: "wide", skin: "#fffdf6", brown: "#8a5638", mood: "smug",
      hair: { style: "short", color: "#fbf8ff" }, face: { beard: "#e6def5", mustache: "#fbf8ff", brows: "#fbf8ff", browW: 20 },
      top: { style: "dress", color: "#6a54b5", accent: GOLD }, shoes: { style: "tsinelas", color: GOLD },
      custom: {
        headBack: (m, { cut }) => [[-1.05, -0.5, 84], [1.05, -0.5, 84], [-1.0, -1.05, 96], [1.0, -1.05, 96], [-0.45, -1.5, 110], [0.5, -1.5, 110]].map(([u, v, r]) => cut.oval(...m.P(u, v), r, r * 0.9, "#cfc4ee")),
        front: (m, { cut, ink }) => [cut.path(`M${m.cx - 140},${m.T(0.02)}Q${m.cx},${m.T(0.1)} ${m.cx + 140},${m.T(0.02)}L${m.cx + 110},${m.T(0.3)}L${m.cx + 60},${m.T(0.24)}L${m.cx},${m.T(0.46)}L${m.cx - 60},${m.T(0.24)}L${m.cx - 110},${m.T(0.3)}Z`, GOLD), ink.poly([[m.cx + 20, m.T(0.52)], [m.cx - 46, m.T(0.72)], [m.cx - 4, m.T(0.72)], [m.cx - 22, m.T(0.88)], [m.cx + 50, m.T(0.66)], [m.cx + 8, m.T(0.66)]], "#ffe58a")],
        hat: (m, { cut, ink }) => [...[[-0.78, -0.78, 62], [0.78, -0.78, 62], [-0.36, -0.98, 76], [0.4, -0.98, 76], [0, -1.2, 92]].map(([u, v, r]) => cut.oval(...m.P(u, v), r, r * 0.82, "#fbf8ff")), ink.line(`M${m.P(-0.3, -1.2)}q30,-44 66,-10M${m.P(0.2, -0.9)}q34,-34 66,0`, "#cfc4ee", 10), cut.poly([m.P(1.24, -1.4), m.P(0.98, -0.96), m.P(1.16, -0.98), m.P(1.02, -0.58), m.P(1.42, -1.1), m.P(1.22, -1.1)], GOLD)],
      } },
    { id: "hatid-balita", name: "Hatid", role: "Pagod na tagahatid ng balita", build: "tall", skin: "#fffdf6", brown: "#c48a5c", mood: "sad",
      hair: { style: "fringe", color: "#4a2f2a" }, face: { cheeks: false },
      top: { style: "tee", color: "#2f9a94", accent: "#d9f0ea" }, bottom: { style: "skirt", color: "#257a76" }, shoes: { style: "tsinelas", color: "#a0603c" },
      custom: {
        back: (m, { cut, ink }) => [...[[300, 150, "#fff3cf"], [236, 230, "#ffe0a3"], [680, 90, "#fff3cf"], [752, 190, "#ffe0a3"], [820, 290, "#fff3cf"]].flatMap(([x, y, c]) => [cut.box(x - 34, y, 68, 480, 20, c), ink.box(x - 34, y + 110, 68, 24, 0, "#d8483f"), ink.oval(x, y + 18, 18, 11, "#c9a86a")]), cut.path("M200,520H850Q880,900 780,960H270Q170,900 200,520Z", "#a0603c"), ink.line("M206,600H848", "#7a4529", 16)],
        front: (m, { cut, ink }) => [ink.line(`M${m.cx - 92},${m.T(0)}V${m.T(0.96)}M${m.cx + 92},${m.T(0)}V${m.T(0.96)}`, "#7a4529", 24), cut.box(m.cx - 122, m.T(0.86), 244, 44, 8, GOLD)],
        hat: (m, { ink, dark }) => { const y = m.head.y + 24 * m.s; return [ink.line(`M${m.cx - 82 * m.s + 9},${y}q20,16 42,2M${m.cx + 42 * m.s + 9},${y}q20,16 42,2`, dark(m.skin, 0.4), 9)]; },
      } },
    { id: "pilyo", name: "Pilyo", role: "Batang manloloko na may ninakaw na korona", build: "tiny", skin: "#fffdf6", brown: "#a9683f", mood: "smug",
      hair: { style: "curly", color: "#2b1c1a" }, face: { eyes: "big", freckles: true },
      top: { style: "sando", color: "#e85f4c", accent: "#ffe3b8" }, bottom: { style: "shorts", color: "#fbe3b0" }, shoes: { style: "none" },
      custom: {
        back: (m, { cut, ink }) => [cut.path(`M${m.cx - 120},${m.T(0.02)}H${m.cx + 120}L${m.cx + 320},1470Q${m.cx + 200},1500 ${m.cx + 100},1470Q${m.cx},1500 ${m.cx - 100},1470Q${m.cx - 200},1500 ${m.cx - 320},1470Z`, "#6a54b5"), ink.line(`M${m.cx - 300},1440Q${m.cx},1476 ${m.cx + 300},1440`, GOLD, 20)],
        hat: (m, { cut, ink }) => { const q = (u, v) => m.P(u * 0.96 - v * 0.16 - 0.06, v + u * 0.2); return [cut.poly([q(-1.08, -0.5), q(-1.3, -1.6), q(-0.62, -1.12), q(0, -1.95), q(0.62, -1.12), q(1.3, -1.6), q(1.08, -0.5)], GOLD), ink.poly([q(-1.1, -0.72), q(1.1, -0.72), q(1.08, -0.52), q(-1.08, -0.52)], "#d08f17"), ...[[-0.6, "#e85f4c"], [0, "#2f9a94"], [0.6, "#e85f4c"]].map(([u, c]) => cut.oval(...q(u, -0.92), 24, 24, c)), ...[[-1.3, -1.62], [0, -1.98], [1.3, -1.62]].map(([u, v]) => cut.oval(...q(u, v), 20, 20, "#ffe58a"))]; },
      } },
  ],
  places: [
    { id: "cloud-palace", name: "Palasyo sa ulap", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#8cc4ec"), ink.box(0, 700, 1080, 1220, 0, "#aed8f2"), ink.oval(540, 640, 330, 330, "#ffe9a8"), ink.oval(540, 640, 240, 240, "#ffd968"),
      ...[[160, 330, 1], [900, 300, 0.8]].flatMap(([x, y, s]) => [ink.oval(x, y, 130 * s, 44 * s, "#ffffff"), ink.oval(x + 60 * s, y - 34 * s, 80 * s, 50 * s, "#ffffff")]),
      cut.path("M60,560L540,330L1020,560Z", STONE), ink.path("M190,536L540,372L890,536Z", "#c9b8e8"), ink.star(540, 480, 46, GOLD, 8, 0.6), cut.box(50, 556, 980, 60, 8, GOLD),
      ...[100, 270, 730, 900].flatMap((x) => [cut.box(x, 640, 84, 620, 4, STONE), ink.line(`M${x + 24},680V1220M${x + 46},680V1220M${x + 66},680V1220`, "#dccfc0", 7), cut.box(x - 18, 610, 120, 40, 8, "#e9dccb"), cut.box(x - 18, 1236, 120, 44, 8, "#e9dccb")]),
      cut.path("M430,1260V900Q430,790 540,790T650,900V1260Z", "#6a54b5"), cut.box(410, 1070, 260, 50, 20, GOLD), cut.box(400, 1090, 44, 180, 14, GOLD), cut.box(636, 1090, 44, 180, 14, GOLD),
      cut.box(210, 1270, 660, 44, 6, STONE), cut.box(130, 1312, 820, 50, 6, "#e9dccb"),
      ...[[-20, 1400, 190], [230, 1390, 170], [470, 1410, 190], [740, 1390, 180], [1010, 1400, 200]].map(([x, y, r]) => cut.oval(x, y, r, 80, "#ffffff")), ink.box(0, 1400, 1080, 520, 0, "#ffffff"), ink.line("M90,1560q70,-50 140,0t140,0M640,1640q80,-50 160,0t160,0M230,1780q60,-40 120,0t120,0", "#dcecf7", 16)] },
    { id: "seaside-village", name: "Nayon sa tabing-dagat", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#fbd9a6"), ink.oval(250, 470, 120, 120, "#fff0c2"), ink.path("M0,820Q180,620 400,760T820,640T1080,700V1100H0Z", "#c79bb0"),
      ink.box(0, 860, 1080, 420, 0, "#3fa3b5"), ink.line("M60,930h140M300,900h90M420,980h120M90,1100h110M330,1130h180", "#8fd3d8", 12),
      ink.line("M250,960V760", "#7a4529", 14), cut.path("M262,770Q380,830 372,930H262Z", STONE), cut.path("M120,960h270q-20,80 -80,80H190q-50,0 -70,-80Z", "#a0452f"),
      cut.path("M560,1300Q600,900 820,800T1080,700V1320H560Z", "#cfa15f"),
      ...[[830, 840, 210, 220, "#f3c9a2"], [640, 960, 170, 190, "#f7efe4"], [970, 1040, 170, 230, "#e9a58a"], [780, 1070, 200, 200, "#f7efe4"]].flatMap(([x, y, w, h, c]) => [cut.box(x, y, w, h, 4, c), cut.poly([[x - 18, y + 6], [x + w / 2, y - 70], [x + w + 18, y + 6]], "#b8553a"), ink.box(x + 26, y + 44, 38, 50, 18, "#4a6a86"), ink.box(x + w - 74, y + h - 96, 48, 96, 20, "#7a4529")]),
      cut.path("M0,1290Q300,1230 560,1290T1080,1260V1920H0Z", "#f0d29a"), ink.path("M0,1290Q300,1230 560,1290L560,1310Q300,1256 0,1316Z", "#ffffff"), ink.line("M120,1560h70M420,1700h90M800,1600h70M240,1800h60M900,1780h80", "#dcb877", 12),
      cut.path("M70,1290q-50,70 0,140h90q50,-70 0,-140Z", "#b8553a"), cut.box(66, 1262, 98, 34, 10, "#9a4129"), ink.line("M56,1350h118", STONE, 14), cut.path("M960,1330q-40,56 0,112h76q40,-56 0,-112Z", "#b8553a"), cut.box(956, 1306, 84, 30, 10, "#9a4129")] },
  ],
  props: [
    { id: "thunder-stick", name: "Tungkod ng kulog", size: 0.55, grip: [220, 470], draw: ({ cut, ink }) => [ink.line("M190,560L300,250", "#7a4529", 36), ink.line("M214,492L236,430", GOLD, 40), cut.oval(300, 250, 44, 44, "#6a54b5"), cut.poly([[420, 24], [250, 170], [330, 186], [270, 330], [470, 150], [380, 140]], "#ffd23f"), ink.line("M500,60l40,-20M520,140l50,4M480,220l40,28M230,110l-46,-24M210,190l-50,4", GOLD, 14)] },
    { id: "messenger-sandals", name: "Sandalyas", size: 0.5, grip: [300, 90], draw: ({ cut, ink }) => [ink.line("M180,220Q240,60 300,70Q360,60 420,220", "#7a4529", 14), ...[170, 430].flatMap((x) => [cut.path(`M${x},180C${x + 90},180 ${x + 96},300 ${x + 74},380C${x + 64},440 ${x + 78},540 ${x},540C${x - 78},540 ${x - 64},440 ${x - 74},380C${x - 96},300 ${x - 90},180 ${x},180Z`, "#c98a4e"), ink.line(`M${x - 72},300Q${x},240 ${x + 72},300M${x - 66},380Q${x},320 ${x + 66},380M${x - 56},470Q${x},420 ${x + 56},470`, "#8c4a2a", 24), cut.oval(x, 270, 18, 18, GOLD)])] },
    { id: "sealed-box", name: "Kahong bawal buksan", size: 0.6, grip: [300, 420], draw: ({ cut, ink }) => [cut.path("M120,200q-50,-60 0,-90q-10,-60 50,-50q30,-40 70,-4q50,-40 80,6q60,-30 80,24q60,0 50,56q30,40 -20,70Z", "#b9a3e0"), ink.line("M170,130q30,-40 60,0M300,110q30,-40 64,4", "#8f74c4", 11), cut.box(90, 230, 420, 300, 14, "#a0603c"), ink.line("M110,330H490M110,430H490", "#7f4628", 10), cut.path("M70,240q0,-90 90,-90h280q90,0 90,90Z", "#b8733f"), cut.box(64, 226, 472, 42, 10, GOLD), ink.line("M190,152V528M410,152V528M94,390H506", "#efd9a5", 22), cut.oval(300, 300, 60, 60, "#c0392f"), ink.line("M274,280l52,40M326,280l-52,40", "#8c2420", 12)] },
  ],
};
