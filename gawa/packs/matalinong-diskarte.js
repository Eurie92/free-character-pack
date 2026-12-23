// Matalinong Diskarte: clever tricks in history, told with roles, never as real people.
const STONE = "#b9b0a0", TOWER = "#a69c8b", GOLD = "#f2b84b", IRON = "#8b97a3", CREAM = "#fff3cf";
const ball = ({ cut, ink, light }, x, y, r, c) => [
  cut.oval(x, y, r, r, c),
  ink.line(`M${x - r * 0.7},${y - r * 0.3}Q${x},${y - r * 0.9} ${x + r * 0.7},${y - r * 0.2}M${x - r * 0.75},${y + r * 0.15}Q${x},${y - r * 0.4} ${x + r * 0.75},${y + r * 0.25}M${x - r * 0.5},${y + r * 0.6}Q${x + r * 0.1},${y + r * 0.1} ${x + r * 0.55},${y + r * 0.6}`, light(c, 0.35), r * 0.12),
];
const jar = ({ cut, ink }, x, y, k, c) => [
  cut.path(`M${x - 50 * k},${y - 200 * k}Q${x - 120 * k},${y - 120 * k} ${x - 60 * k},${y}H${x + 60 * k}Q${x + 120 * k},${y - 120 * k} ${x + 50 * k},${y - 200 * k}Z`, c),
  cut.box(x - 62 * k, y - 220 * k, 124 * k, 30 * k, 10, c), ink.line(`M${x - 84 * k},${y - 118 * k}Q${x},${y - 94 * k} ${x + 84 * k},${y - 118 * k}`, CREAM, 10 * k),
];

export default {
  slug: "matalinong-diskarte",
  name: "Matalinong Diskarte",
  line: "Akala nila talo na. May naisip pala.",
  color: "#b5543f",
  cast: [
    {
      id: "bantay-antok", name: "Bantay Antok", role: "Tamad na bantay", build: "wide", skin: "#fffdf6", brown: "#c98c5f", mood: "smug",
      hair: { style: "short", color: "#4a2f2a" }, face: { beard: "#4a2f2a" },
      top: { style: "tee", color: "#5f8a5b" }, bottom: { style: "pants", color: "#6f5a45" }, shoes: { style: "boots", color: "#4a2f2a" }, extras: [{ style: "belt", color: "#5b3a2e", accent: GOLD }],
      custom: {
        // A pillow strapped behind the head, and a helmet like a cooking pot.
        headBack: (m, { cut, ink }) => {
          const [x, y] = m.P(0, -0.2);
          return [
            cut.path(`M${x - 290},${y - 190}Q${x},${y - 250} ${x + 290},${y - 190}Q${x + 256},${y} ${x + 290},${y + 180}Q${x},${y + 226} ${x - 290},${y + 180}Q${x - 256},${y} ${x - 290},${y - 190}Z`, "#a9cfe3"),
            ink.line(`M${x - 236},${y - 160}Q${x - 214},${y} ${x - 236},${y + 156}M${x + 236},${y - 160}Q${x + 214},${y} ${x + 236},${y + 156}`, "#fffaf0", 18),
          ];
        },
        hat: (m, { cut, ink }) => [
          cut.oval(...m.P(0, -1.3), 24, 24, "#6f7a86"),
          cut.path(`M${m.P(-1.08, -0.42)}C${m.P(-1.1, -1.5)} ${m.P(1.1, -1.5)} ${m.P(1.08, -0.42)}Q${m.P(0, -0.62)} ${m.P(-1.08, -0.42)}Z`, IRON),
          cut.path(`M${m.P(-1.26, -0.5)}Q${m.P(0, -0.8)} ${m.P(1.26, -0.5)}L${m.P(1.22, -0.3)}Q${m.P(0, -0.58)} ${m.P(-1.22, -0.3)}Z`, "#6f7a86"),
          ink.line(`M${m.P(-0.6, -0.9)}Q${m.P(-0.4, -1.1)} ${m.P(-0.1, -1.12)}`, "#d5dde3", 13),
        ],
      },
    },
    {
      id: "heneral-yabang", name: "Heneral Yabang", role: "Mayabang na heneral", build: "tall", headSize: 0.94, skin: "#fffdf6", brown: "#a86b45", mood: "angry",
      hair: { style: "short", color: "#231716" }, face: { mustache: "#231716", browW: 1.3 },
      top: { style: "longsleeve", color: "#c23a35", accent: GOLD }, bottom: { style: "pants", color: "#3a2f4a" }, shoes: { style: "boots", color: "#231716" }, extras: [{ style: "cape", color: "#5b2d63" }],
      custom: {
        front: (m, { cut, ink }) => [
          cut.path(`M${m.cx - 106},${m.T(0.1)}Q${m.cx},${m.T(0.02)} ${m.cx + 106},${m.T(0.1)}L${m.cx + 92},${m.T(0.62)}Q${m.cx},${m.T(0.8)} ${m.cx - 92},${m.T(0.62)}Z`, GOLD),
          ink.line(`M${m.cx},${m.T(0.1)}V${m.T(0.68)}M${m.cx - 74},${m.T(0.34)}Q${m.cx - 36},${m.T(0.46)} ${m.cx},${m.T(0.36)}Q${m.cx + 36},${m.T(0.46)} ${m.cx + 74},${m.T(0.34)}`, "#c9822f", 11),
        ],
        over: (m, { cut }) => [-1, 1].map((k) => cut.path(`M${m.cx + k * 62},${m.T(0.02)}Q${m.cx + k * 130},${m.T(-0.14)} ${m.cx + k * 190},${m.T(0.08)}Q${m.cx + k * 196},${m.T(0.22)} ${m.cx + k * 150},${m.T(0.2)}Q${m.cx + k * 110},${m.T(0.1)} ${m.cx + k * 62},${m.T(0.02)}Z`, GOLD)),
        hat: (m, { cut, ink }) => [
          cut.path(`M${m.P(-0.12, -1.2)}C${m.P(-0.3, -2.1)} ${m.P(0.7, -2.4)} ${m.P(1.36, -1.86)}C${m.P(1.9, -1.4)} ${m.P(1.84, -0.7)} ${m.P(1.5, -0.3)}C${m.P(1.56, -1.0)} ${m.P(1.16, -1.44)} ${m.P(0.16, -1.2)}Z`, "#e8743b"),
          ink.line(`M${m.P(0.1, -1.34)}C${m.P(0.3, -1.9)} ${m.P(1.1, -1.9)} ${m.P(1.52, -1.0)}`, "#f7b27a", 13),
          cut.path(`M${m.P(-1.06, -0.4)}C${m.P(-1.1, -1.55)} ${m.P(1.1, -1.55)} ${m.P(1.06, -0.4)}Q${m.P(0, -0.66)} ${m.P(-1.06, -0.4)}Z`, GOLD),
          ink.line(`M${m.P(-1, -0.52)}Q${m.P(0, -0.78)} ${m.P(1, -0.52)}`, "#c23a35", 20),
        ],
      },
    },
    {
      id: "tahimik-na-manghahabi", name: "Lola Habi", role: "Tahimik na manghahabi", build: "elder", skin: "#fffdf6", brown: "#7c4c32", mood: "neutral",
      hair: { style: "bun", color: "#e4dfe2" }, face: { wrinkles: true }, top: { style: "dress", color: "#2f6f8f", accent: CREAM }, shoes: { style: "shoes", color: "#5b3a2e" },
      custom: {
        back: (m, k) => [
          ...ball(k, m.cx - 170, m.T(-0.12), 86, "#d8483f"), ...ball(k, m.cx + 180, m.T(-0.14), 92, GOLD),
          k.cut.path(`M${m.cx - 270},${m.T(0.02)}H${m.cx + 270}L${m.cx + 214},${m.T(0.98)}H${m.cx - 214}Z`, "#b98548"),
          k.ink.line(`M${m.cx - 252},${m.T(0.24)}H${m.cx + 252}M${m.cx - 240},${m.T(0.48)}H${m.cx + 240}M${m.cx - 226},${m.T(0.72)}H${m.cx + 226}`, "#8a5a2e", 15),
        ],
        headBack: (m, { ink }) => { const [x, y] = m.P(0, -1.36); return [ink.line(`M${x - 120},${y + 40}L${x + 130},${y - 50}`, "#b5543f", 20), ink.oval(x + 134, y - 52, 24, 24, GOLD)]; },
        front: (m, { ink }) => [
          ink.line(`M${m.cx - 76},${m.T(0.02)}L${m.cx - 70},${m.T(0.86)}M${m.cx + 76},${m.T(0.02)}L${m.cx + 70},${m.T(0.86)}`, "#8a5a2e", 22),
          ...[1.14, 1.28].map((t) => ink.line(`M${m.cx - 150},${m.T(t)}Q${m.cx},${m.T(t) + 20} ${m.cx + 150},${m.T(t)}`, "#8fc3d6", 13)),
        ],
      },
    },
  ],
  places: [
    {
      id: "tarangkahan", name: "Tarangkahan ng bayan",
      draw: ({ cut, ink }) => [
        ink.box(0, 0, 1080, 1920, 0, "#f3d3a0"), cut.oval(540, 420, 90, 90, "#f9e2a4"), cut.path("M-20,900L200,640L420,860L640,620L900,850L1100,700V1200H-20Z", "#d3a57a"),
        ...Array.from({ length: 9 }, (_, i) => cut.box(i * 126 - 14, 700, 78, 80, 4, STONE)), cut.box(-20, 760, 1120, 640, 0, STONE),
        ...[[70, 900], [120, 1010], [90, 1130], [880, 900], [930, 1040], [890, 1180], [60, 1260], [960, 1280]].map(([x, y]) => ink.box(x, y, 96, 40, 8, TOWER)),
        ...[230, 700].flatMap((x) => [
          ...[0, 1, 2].map((i) => cut.box(x - 14 + i * 64, 470, 50, 70, 4, TOWER)), cut.box(x, 520, 150, 880, 0, TOWER),
          ink.box(x + 54, 640, 42, 100, 20, "#4a3f3a"), ink.box(x + 20, 860, 60, 26, 6, "#91887a"), ink.box(x + 70, 1040, 60, 26, 6, "#91887a"),
        ]),
        ink.path("M380,1400V980Q380,800 540,800Q700,800 700,980V1400Z", "#f3d3a0"), ink.path("M380,1100Q460,1010 540,1070Q620,1000 700,1080V1400H380Z", "#8fa86b"),
        ink.path("M440,1400Q560,1240 520,1080L556,1076Q620,1230 640,1400Z", "#d9b07c"),
        ink.path("M380,1400V980Q380,800 540,800Q700,800 700,980V1400H668V980Q668,836 540,836Q412,836 412,980V1400Z", "#7d7466"),
        cut.poly([[380, 930], [430, 970], [430, 1430], [380, 1400]], "#8a4f35"), cut.poly([[700, 930], [650, 970], [650, 1430], [700, 1400]], "#8a4f35"),
        ink.box(0, 1396, 1080, 524, 0, "#c99a66"), ink.path("M400,1396H680L860,1920H220Z", "#d9b07c"),
        ...[[120, 1500], [950, 1530], [180, 1740], [900, 1760]].map(([x, y]) => ink.oval(x, y, 60, 14, "#b58550")),
      ],
    },
    {
      id: "lumang-palengke", name: "Lumang palengke",
      draw: (k) => {
        const { cut, ink } = k;
        return [
          ink.box(0, 0, 1080, 1920, 0, "#bfdfe0"),
          cut.box(60, 520, 260, 600, 0, "#e6c79a"), cut.poly([[30, 540], [190, 400], [350, 540]], "#b5543f"),
          cut.box(360, 600, 300, 520, 0, "#d9ab7a"), cut.poly([[330, 616], [510, 480], [690, 616]], "#8a4f35"),
          cut.box(710, 500, 320, 620, 0, "#efd9b4"), cut.poly([[680, 520], [870, 370], [1060, 520]], "#b5543f"),
          ...[[110, 610], [220, 610], [485, 680], [780, 600], [910, 600]].map(([x, y]) => ink.box(x, y, 50, 80, 24, "#5b4a45")),
          ink.box(0, 1100, 1080, 300, 0, "#c9a878"), ...[60, 420, 650, 1010].map((x) => ink.box(x, 850, 18, 540, 4, "#6f4a35")),
          ...[[40, "#c23a35"], [630, "#2f6f8f"]].flatMap(([x, c]) => [0, 1, 2, 3, 4].map((i) => cut.path(`M${x + 20 + i * 76},790h76v110q-38,40 -76,0Z`, i % 2 ? CREAM : c))),
          ...[["#d8483f", 80], [GOLD, 190], ["#5f8a5b", 300]].flatMap(([c, x]) => [cut.box(x, 1104, 100, 60, 28, c), ink.oval(x + 22, 1134, 14, 18, CREAM)]),
          cut.box(56, 1196, 390, 200, 4, "#a86b45"), cut.box(40, 1160, 420, 40, 8, "#8a4f35"),
          ...jar(k, 710, 1162, 0.55, "#b5543f"), ...jar(k, 840, 1162, 0.7, "#c98f5c"), ...jar(k, 970, 1162, 0.5, "#8a4f35"),
          cut.box(636, 1196, 400, 200, 4, "#a86b45"), cut.box(620, 1160, 430, 40, 8, "#8a4f35"),
          ink.box(0, 1390, 1080, 530, 0, "#d3ab78"), ...[[180, 1500], [600, 1470], [900, 1580], [340, 1690], [760, 1770]].map(([x, y]) => ink.oval(x, y, 74, 18, "#c0955f")),
        ];
      },
    },
  ],
  props: [
    {
      id: "clay-jar", name: "Banga", size: 0.5, grip: [300, 100],
      draw: ({ cut, ink }) => [
        cut.path("M210,120Q70,230 110,390Q140,530 220,550H380Q460,530 490,390Q530,230 390,120Z", "#b5653f"), cut.box(180, 70, 240, 62, 24, "#c97d52"),
        ink.line("M112,300Q300,360 488,300", CREAM, 18), ink.line("M130,380l50,40l50,-26l50,34l50,-34l50,26l60,-40", "#7a3a26", 14), ink.path("M170,220Q200,170 240,160Q200,210 196,270Z", "#d99a72"),
      ],
    },
    {
      id: "cart", name: "Kariton", size: 0.8, grip: [530, 250],
      draw: ({ cut, ink }) => [
        cut.poly([[380, 290], [560, 226], [566, 256], [390, 340]], "#8a4f35"), cut.path("M90,210Q240,90 400,210Z", "#e3c988"), ink.line("M150,190l30,-40M220,176l10,-50M300,180l24,-44", "#c9a55a", 11),
        cut.poly([[50, 200], [440, 200], [410, 370], [80, 370]], "#b98548"), ink.line("M60,256H428M70,312H418", "#8a5a2e", 12),
        cut.oval(240, 420, 132, 132, "#6f3f2a"), ink.oval(240, 420, 98, 98, "#fbeed8"), ink.line("M240,320V520M140,420H340M170,350L310,490M310,350L170,490", "#6f3f2a", 20), cut.oval(240, 420, 28, 28, GOLD),
      ],
    },
    {
      id: "rope", name: "Lubid", size: 0.5, grip: [300, 130],
      draw: ({ ink }) => [
        ...[390, 340, 290].map((y, i) => ink.line(`M110,${y}a190,130 0 1 0 380,0a190,130 0 1 0 -380,0`, ["#8f6230", "#a8793f", "#c99a5c"][i], 52)),
        ink.line("M110,300l26,-24M150,214l34,-10M240,164l34,6M350,164l30,16M440,214l20,28M486,290l2,34M430,372l-32,14M320,416l-34,-4M200,392l-28,-20", CREAM, 9),
        ink.line("M450,380Q520,450 500,540", "#c99a5c", 46), ink.line("M478,500l44,8M470,540l50,4", "#8f6230", 12),
      ],
    },
  ],
};
