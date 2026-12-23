// Liham kay Tatay: quiet family stories told through one letter. Fiction, always labelled. Pride first, never pity.
export default {
  slug: "liham-kay-tatay", name: "Liham kay Tatay", line: "May sulat na hindi niya nabasa agad.",
  color: "#c9473f",
  cast: [
    { id: "tatay-ruben", name: "Tatay Ruben", role: "Nagtitinda ng banana cue", build: "adult", skin: "#fffdf6", brown: "#8a5437", mood: "happy",
      hair: { style: "short", color: "#4a4248" }, face: { mustache: "#4a4248", brows: "#4a4248", wrinkles: true },
      hat: { style: "bucket", color: "#f3e3bf", accent: "#e2cb98" }, top: { style: "apron", color: "#c9473f", accent: "#a83530", under: "#f3ead8" }, bottom: { style: "pants", color: "#4b5a70" }, shoes: { color: "#4a2f24" },
      extras: [{ style: "towel", color: "#a9d6dc", accent: "#2f7f8c" }],
      custom: { front: (m, { cut, ink }) => [...[[-42, -12], [42, 12]].flatMap(([a, d]) => { const x = m.cx + a, y = m.T(0.72); return [ink.line(`M${x},${y}L${x + d * 2},${y - 236}`, "#f3dfb0", 12), ...[50, 114, 178].map((h) => cut.oval(x + (d * 2 * h) / 236, y - h, 34, 37, h === 114 ? "#f2b04a" : "#d98324"))]; }), cut.box(m.cx - 88, m.T(0.7), 176, 92, 18, "#f6c445"), ink.line(`M${m.cx - 68},${m.T(0.7) + 22}h136`, "#c98a1f", 7)] } },
    { id: "luningning", name: "Luningning", role: "Anak na proud", build: "kid", skin: "#fffdf6", brown: "#b57850", mood: "happy", headSize: 1.04,
      hair: { style: "pigtails", color: "#2b1c1a" }, face: { eyes: "big", lashes: true },
      top: { style: "tee", color: "#fbf6ea", accent: "#2f6fa8" }, bottom: { style: "skirt", color: "#2f6fa8" }, shoes: { color: "#2a1b26" },
      extras: [{ style: "backpack", color: "#f2b632" }],
      custom: {
        front: (m, { cut, ink }) => [ink.line(`M${m.cx - 60},${m.T(0.02)}L${m.cx},${m.T(0.52)}L${m.cx + 60},${m.T(0.02)}`, "#d8483f", 16), cut.oval(m.cx, m.T(0.64), 54, 54, "#f6c445"), ink.star(m.cx, m.T(0.64), 34, "#a8650f")],
        hat: (m, { cut }) => [-1, 1].flatMap((k) => { const [x, y] = m.P(k * 0.98, -0.36); return [cut.poly([[x, y], [x + k * 62, y - 46], [x + k * 62, y + 30]], "#d8483f"), cut.poly([[x, y], [x - k * 14, y - 72], [x + k * 44, y - 64]], "#d8483f"), cut.oval(x, y, 16, 16, "#f08f6a")]; }) } },
    { id: "aling-tere", name: "Aling Tere", role: "Mabait na kapitbahay", build: "wide", skin: "#fffdf6", brown: "#c99467", mood: "neutral",
      hair: { style: "short", color: "#6a3d2c" }, face: { lips: "#b23a48", mole: true, glasses: "#6a3d2c" },
      top: { style: "duster", color: "#5a9a78", accent: "#f7e3b0" }, shoes: { style: "tsinelas", color: "#8d5fa8" },
      custom: { hat: (m, { cut, ink }) => [[-0.78, -0.72], [0.78, -0.72], [-0.42, -1.04], [0.42, -1.04], [0, -1.16]].flatMap(([u, v]) => { const [x, y] = m.P(u, v), s = m.s; return [cut.box(x - 40 * s, y - 30 * s, 80 * s, 60 * s, 24 * s, "#f08fb0"), ink.line(`M${x - 18 * s},${y - 20 * s}v${40 * s}M${x},${y - 22 * s}v${44 * s}M${x + 18 * s},${y - 20 * s}v${40 * s}`, "#c95f86", 6 * s)]; }) } },
  ],
  places: [
    { id: "tarangkahan", name: "Tarangkahan ng paaralan", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#cdebf0"), ink.box(620, 330, 240, 50, 25, "#f4fbfb"), ink.box(690, 296, 120, 64, 32, "#f4fbfb"),
      cut.box(210, 600, 660, 600, 8, "#f7e3b5"), cut.path("M170,610L250,500H830L910,610Z", "#b5533c"), ...[0, 1, 2, 3].flatMap((i) => [ink.box(250 + i * 152, 670, 116, 130, 8, "#8cc3cf"), ink.line(`M${308 + i * 152},670V800M${250 + i * 152},735H${366 + i * 152}`, "#fffaf0", 8)]), ink.box(210, 840, 660, 20, 0, "#d9b874"), cut.box(470, 920, 140, 280, 8, "#8a5535"),
      cut.box(80, 640, 46, 560, 10, "#8a5a3a"), cut.oval(100, 560, 170, 150, "#5fae58"), cut.oval(30, 660, 120, 100, "#4f9a55"),
      ink.line("M0,420Q270,500 540,440T1080,410", "#8b7f8a", 6), ...[60, 190, 320, 450, 580, 710, 840, 970].map((x, i) => { const y = [436, 458, 462, 453, 432, 418, 413, 410][i]; return ink.poly([[x, y], [x + 62, y], [x + 30, y + 72]], ["#d8483f", "#f6c445", "#2f6fa8", "#5fae58"][i % 4]); }),
      ink.box(0, 1180, 1080, 220, 0, "#a9c98a"), ink.path("M440,1180H640L760,1400H320Z", "#e8d6b0"),
      ...[-1, 1].flatMap((k) => { const x = 540 + k * 480; return [ink.line(`M${x - 80},930V1370M${x - 40},930V1370M${x},930V1370M${x + 40},930V1370M${x + 80},930V1370`, "#2f6fa8", 16), cut.box(x - 100, 910, 200, 26, 8, "#2f6fa8"), cut.box(x - 100, 1330, 200, 26, 8, "#2f6fa8")]; }),
      ...[-1, 1].flatMap((k) => { const x = 540 + k * 330; return [cut.box(x - 50, 760, 100, 640, 8, "#e5c48c"), cut.box(x - 64, 730, 128, 44, 10, "#b5533c")]; }),
      ink.box(0, 1390, 1080, 530, 0, "#c9bfb0"), cut.box(-20, 1380, 1120, 36, 6, "#ddd4c4"), ink.line("M270,1420L200,1920M540,1420V1920M810,1420L880,1920M0,1640H1080", "#b5aa99", 8)] },
    { id: "bahay", name: "Munting bahay", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#3f4f7d"), ink.box(0, 620, 1080, 500, 0, "#6f6a94"), ink.box(0, 900, 1080, 500, 0, "#c98a86"), cut.oval(850, 380, 74, 74, "#fdf0c4"), ...[[180, 300], [400, 260], [620, 350], [960, 560], [90, 480]].map(([x, y]) => ink.star(x, y, 14, "#fdf0c4")),
      cut.path("M-20,1100Q90,900 240,1010V1400H-20Z", "#4c6b5c"), cut.path("M900,1040Q1000,880 1100,960V1400H880Z", "#4c6b5c"),
      cut.box(170, 760, 740, 620, 8, "#6aa79c"), ink.line("M170,840H910M170,920H910M170,1000H910M170,1080H910M170,1160H910M170,1240H910M170,1320H910", "#5a958a", 7), cut.path("M100,780L260,540H820L980,780Z", "#a8503f"), ink.line("M300,560L200,770M420,555L360,772M540,555V772M660,555L720,772M780,560L880,770", "#8a3f33", 9),
      cut.box(240, 870, 290, 260, 10, "#f3e3c0"), ink.box(262, 892, 246, 216, 4, "#ffd77a"), ink.line("M344,892V1108M426,892V1108M262,964H508M262,1036H508", "#f3e3c0", 10), cut.path("M262,892H330Q320,980 262,1020ZM508,892H440Q450,980 508,1020Z", "#e2705f"), cut.box(226, 1126, 318, 24, 8, "#8a5535"),
      ...[262, 340, 418].flatMap((x, i) => [cut.box(x, 1090, 58, 44, 10, "#c9703f"), cut.oval(x + 29, 1074, 34, 26, ["#5fae58", "#4f9a55", "#5fae58"][i]), ink.oval(x + 20, 1068, 9, 9, "#f08fb0"), ink.oval(x + 42, 1072, 9, 9, "#f6c445")]),
      cut.box(620, 890, 210, 490, 10, "#8a5535"), ink.box(644, 916, 162, 200, 6, "#a56d45"), ink.box(644, 1140, 162, 210, 6, "#a56d45"), ink.oval(652, 1130, 13, 13, "#f6c445"), cut.box(700, 800, 50, 56, 12, "#ffe9a8"),
      ink.box(0, 1380, 1080, 540, 0, "#8a7468"), cut.box(590, 1370, 270, 34, 8, "#b9a48f"), ink.path("M590,1404H860L1000,1920H460Z", "#a8917f"), cut.box(960, 1300, 90, 90, 12, "#c9703f"), cut.oval(1004, 1250, 72, 70, "#5fae58"), cut.box(60, 1290, 130, 26, 8, "#a56d45"), cut.box(76, 1316, 20, 90, 4, "#8a5535"), cut.box(154, 1316, 20, 90, 4, "#8a5535")] },
  ],
  props: [
    { id: "baunan-lata", name: "Baunan", size: 0.55, grip: [300, 500], draw: ({ cut, ink }) => [ink.line("M110,230Q120,60 300,60Q480,60 490,230V470M110,230V470", "#7d8c96", 20), cut.box(120, 400, 360, 140, 30, "#b9c7ce"), cut.box(120, 270, 360, 140, 30, "#c9d5da"), cut.box(120, 160, 360, 120, 40, "#dbe4e7"), cut.oval(300, 150, 40, 20, "#7d8c96"), ink.line("M160,330H440M160,465H440", "#c9473f", 14)] },
    { id: "lumang-sapatos", name: "Lumang sapatos", size: 0.62, grip: [300, 500], draw: ({ cut, ink }) => [cut.path("M210,150H350Q350,230 420,260Q560,290 560,390V420H200Q180,280 210,150Z", "#5b3626"), cut.path("M50,250H190Q190,330 260,360Q420,390 420,480V510H40Q20,380 50,250Z", "#7a4a33"), ink.box(424, 408, 142, 34, 14, "#3a241b"), cut.box(26, 495, 408, 46, 20, "#3a241b"), cut.path("M50,250H190L186,290H46Z", "#a8694a"), ink.line("M196,350L240,318M228,372L270,336M262,386L300,352", "#f3e3bf", 13), cut.box(328, 420, 60, 50, 8, "#a8694a"), ink.line("M336,428h10M356,428h10M374,428h6M336,462h10M356,462h10M374,462h6", "#f3e3bf", 6), ink.line("M80,440Q90,340 120,310", "#a8694a", 12)] },
    { id: "liham", name: "Liham", size: 0.5, grip: [300, 500], draw: ({ cut, ink }) => [cut.path("M60,270L300,90L540,270Z", "#d3a963"), cut.box(110, 40, 380, 380, 10, "#fffaf0"), ink.line("M155,100H440M155,145H410M155,190H440M155,235H370", "#8f9fc0", 12), cut.path("M60,270L300,430L540,270V550H60Z", "#e9c98f"), ink.line("M70,540L240,395M530,540L360,395", "#d3a963", 10), cut.path("M300,520C234,476 254,430 300,458C346,430 366,476 300,520Z", "#c9473f")] },
  ],
};
