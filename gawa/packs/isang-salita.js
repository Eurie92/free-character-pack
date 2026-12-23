// Isang Salita, Dalawang Gulo: one word, two Philippine languages, one mix-up. Three friends, equal in wit.
const PAPER = "#fffaf0", INK = "#2a1b26";

export default {
  slug: "isang-salita",
  name: "Isang Salita, Dalawang Gulo",
  line: "Pareho ang salita. Magkaiba ang ibig sabihin.",
  color: "#d9553f",
  cast: [
    {
      id: "tag", name: "Tag", role: "Kaibigang Tagalog ang salita", build: "tall", skin: "#fffdf6", brown: "#c98c5f", mood: "shock",
      hair: { style: "side", color: "#2b1c1a" }, face: { eyes: "big" }, top: { style: "tee", color: "#d9553f" }, bottom: { style: "pants", color: "#3b4766" }, shoes: { color: PAPER },
      custom: {
        // Travel pillow around the neck.
        over: (m, { cut, ink }) => {
          const x = m.cx, y = m.T(0);
          return [
            cut.path(`M${x - 118},${y - 62}Q${x - 190},${y + 20} ${x - 128},${y + 104}Q${x - 60},${y + 158} ${x - 24},${y + 88}Q${x - 30},${y + 34} ${x - 62},${y + 14}Q${x},${y + 34} ${x + 62},${y + 14}Q${x + 30},${y + 34} ${x + 24},${y + 88}Q${x + 60},${y + 158} ${x + 128},${y + 104}Q${x + 190},${y + 20} ${x + 118},${y - 62}Q${x},${y + 10} ${x - 118},${y - 62}Z`, "#4fb0c6"),
            ...[-1, 1].map((k) => ink.line(`M${x + k * 136},${y - 6}Q${x + k * 146},${y + 46} ${x + k * 100},${y + 90}`, "#d5f0f4", 13)),
          ];
        },
      },
    },
    {
      id: "bis", name: "Bis", role: "Kaibigang Bisaya ang salita", build: "adult", skin: "#fffdf6", brown: "#8f5a3a", mood: "happy",
      hair: { style: "curly", color: "#231716" }, face: { lashes: true, lips: "#c2455a" }, top: { style: "dress", color: "#f2b84b", accent: "#d9553f" }, shoes: { color: "#d9553f" },
      custom: {
        headBack: (m, { cut }) => [[-1.14, -0.5, 104], [1.14, -0.5, 104], [-1.28, 0.1, 108], [1.28, 0.1, 108], [-1.14, 0.62, 92], [1.14, 0.62, 92], [-0.66, -1.06, 104], [0.66, -1.06, 104], [0, -1.24, 108]].map(([u, v, r]) => cut.oval(...m.P(u, v), r, r, "#231716")),
        hat: (m, { cut, ink }) => {
          const [x, y] = m.P(-0.94, -0.72);
          return [...[0, 72, 144, 216, 288].map((d) => cut.oval(x + 42 * Math.cos((d * Math.PI) / 180), y + 42 * Math.sin((d * Math.PI) / 180), 34, 34, "#f08a9c")), ink.oval(x, y, 24, 24, "#f6c445")];
        },
      },
    },
    {
      id: "ilok", name: "Ilok", role: "Kaibigang Ilokano ang salita", build: "wide", skin: "#fffdf6", brown: "#a86b45", mood: "smug",
      hair: { style: "short", color: "#3a2421" }, hat: { style: "bucket", color: "#e8dcc0", accent: "#cdbb93" }, face: { beard: "#3a2421" },
      top: { style: "tee", color: "#4f8a5b" }, bottom: { style: "shorts", color: "#6f5a45" }, shoes: { color: "#5b3a2e" },
      custom: {
        back: (m, { cut, ink }) => [
          cut.box(m.cx - 330, m.T(0.2), 110, 250, 34, "#24496f"), cut.box(m.cx + 220, m.T(0.2), 110, 250, 34, "#24496f"), cut.box(m.cx + 246, m.T(-0.12), 58, 170, 20, "#8fd0dc"),
          cut.box(m.cx - 268, m.T(-0.62), 536, 640, 80, "#2f5f8f"), cut.box(m.cx - 300, m.T(-0.98), 600, 180, 88, "#f2953c"),
          ink.line(`M${m.cx - 220},${m.T(-0.96)}v172M${m.cx + 220},${m.T(-0.96)}v172`, "#5b3a2e", 22),
        ],
        front: (m, { ink }) => [
          ink.line(`M${m.cx - 100},${m.T(0)}L${m.cx - 110},${m.T(0.8)}M${m.cx + 100},${m.T(0)}L${m.cx + 110},${m.T(0.8)}M${m.cx - 104},${m.T(0.36)}H${m.cx + 104}`, "#24496f", 28),
          ink.box(m.cx - 24, m.T(0.36) - 22, 48, 44, 8, "#f2953c"),
        ],
      },
    },
  ],
  places: [
    {
      id: "bus-terminal", name: "Terminal ng bus",
      draw: ({ cut, ink }) => [
        ink.box(0, 0, 1080, 1920, 0, "#c9e2e8"), cut.poly([[-20, 230], [1100, 230], [1100, 330], [-20, 380]], "#5f6b73"), ...[1, 2, 3, 4].map((i) => ink.line(`M${i * 216},236V${366 - i * 9}`, "#7d8992", 10)),
        cut.box(70, 350, 46, 1050, 6, "#8b97a3"), cut.box(964, 330, 46, 1070, 6, "#8b97a3"),
        cut.box(210, 1300, 120, 100, 16, "#2a2a33"), cut.box(770, 1300, 120, 100, 16, "#2a2a33"),
        cut.box(160, 560, 780, 740, 60, "#f3ead8"), ink.box(160, 1000, 780, 110, 0, "#7fb8a4"), cut.box(210, 640, 680, 330, 34, "#2f4a5a"),
        ink.box(228, 656, 316, 298, 22, "#a9d8e6"), ink.box(558, 656, 314, 298, 22, "#a9d8e6"), ink.poly([[270, 940], [380, 670], [440, 670], [330, 940]], "#d5eef4"),
        cut.box(330, 580, 440, 50, 12, "#2a2a33"), ink.line("M360,605h120M510,605h60M600,605h140", "#f6c445", 15),
        ...[250, 850].flatMap((x) => [cut.oval(x, 1165, 48, 48, "#4a4550"), ink.oval(x, 1165, 26, 26, "#f6c445")]),
        cut.box(380, 1130, 340, 90, 16, "#cdbfa6"), ink.line("M400,1160h300M400,1190h300", "#9c8d74", 9), cut.box(140, 1250, 820, 60, 20, "#4a4550"),
        cut.box(96, 700, 60, 120, 20, "#4a4550"), cut.box(944, 700, 60, 120, 20, "#4a4550"),
        ink.box(0, 1390, 1080, 530, 0, "#a9aeb0"), ink.box(0, 1390, 1080, 26, 0, "#f6c445"),
        ...[0, 1, 2, 3, 4, 5].map((i) => ink.poly([[i * 190, 1390], [i * 190 + 70, 1390], [i * 190 + 40, 1416], [i * 190 - 30, 1416]], "#4a4550")),
        ink.line("M0,1560H1080M0,1740H1080M340,1416L260,1920M740,1416L820,1920", "#979da0", 7), cut.oval(860, 460, 74, 74, PAPER), ink.line("M860,460V412M860,460L894,478", INK, 11),
      ],
    },
    {
      id: "hapag-kainan", name: "Hapag ng pamilya",
      draw: ({ cut, ink }) => [
        ink.box(0, 0, 1080, 1920, 0, "#f9e0b0"), ...Array.from({ length: 6 }, (_, i) => ink.box(i * 200, 0, 90, 1180, 0, "#f5d69c")),
        ink.box(0, 1170, 1080, 24, 0, PAPER), ink.box(0, 1194, 1080, 190, 0, "#7fb8a4"), ink.box(0, 1380, 1080, 540, 0, "#c98a5c"),
        ...[[0, 1380], [360, 1380], [720, 1380], [180, 1560], [540, 1560], [900, 1560], [0, 1740], [360, 1740], [720, 1740]].map(([x, y]) => ink.box(x, y, 180, 180, 0, "#d89d70")),
        cut.box(330, 370, 420, 430, 10, "#8a4f35"), ink.box(354, 394, 372, 382, 2, "#a9d8e6"), ink.path("M354,776V660Q440,580 540,670Q640,590 726,680V776Z", "#75b264"), ink.box(534, 394, 14, 382, 0, "#8a4f35"),
        cut.path("M300,350H470Q450,560 300,640Z", "#d9553f"), cut.path("M780,350H610Q630,560 780,640Z", "#d9553f"), cut.box(280, 330, 520, 32, 14, "#5b3a2e"),
        cut.box(820, 640, 230, 760, 24, "#e6eff0"), ink.line("M824,890H1046", "#b5c7ca", 11), ink.box(844, 730, 16, 110, 8, "#8b97a3"), ink.box(844, 940, 16, 150, 8, "#8b97a3"),
        ...[[900, 700, "#f6c445"], [970, 750, "#d9553f"], [910, 800, "#4f8a5b"]].map(([x, y, c]) => cut.box(x, y, 52, 44, 8, c)),
        ink.line("M160,0V430", "#5b3a2e", 9), cut.oval(160, 526, 34, 24, "#fff3cf"), cut.path("M70,520Q90,420 160,420Q230,420 250,520Z", "#2f8f83"),
        cut.box(120, 1160, 40, 250, 8, "#6f3f2a"), cut.box(700, 1160, 40, 250, 8, "#6f3f2a"), cut.box(80, 1120, 700, 46, 16, "#8a4f35"),
        cut.path("M100,1110H760V1166Q700,1200 650,1166Q590,1200 540,1166Q480,1200 430,1166Q370,1200 320,1166Q260,1200 210,1166Q150,1200 100,1166Z", "#fff3cf"),
        cut.path("M170,1112Q180,1030 260,1030Q340,1030 350,1112Z", PAPER), cut.box(150, 1096, 220, 26, 12, "#4fb0c6"),
        cut.path("M430,1070H620Q610,1120 525,1122Q440,1120 430,1070Z", "#d9553f"), ink.oval(525, 1070, 90, 16, "#f2b84b"), cut.box(670, 1010, 56, 104, 12, "#8fd0dc"),
      ],
    },
  ],
  props: [
    {
      id: "word-cards", name: "Word cards", size: 0.6, grip: [300, 480],
      draw: ({ cut, ink }) => [
        // Left card: an ant. Right card: a bird. No words, so one drawing works for the reveal.
        cut.box(40, 90, 250, 400, 24, "#f3a6a0"), cut.box(310, 90, 250, 400, 24, "#bfe3ee"),
        ink.line("M150,280L90,240M150,290L86,300M150,300L96,356M180,280L240,240M180,290L246,300M180,300L236,356M150,200L120,150M180,200L210,150", INK, 11),
        ink.oval(165, 216, 32, 30, INK), ink.oval(165, 280, 24, 34, INK), ink.oval(165, 356, 42, 54, INK),
        ink.line("M430,360v54M462,360v54", "#f2953c", 11), ink.poly([[506, 220], [546, 238], [506, 252]], "#f2953c"),
        ink.path("M336,300Q400,300 418,250Q430,190 480,192Q520,200 514,252Q520,366 436,370Q380,370 336,300Z", "#2f5f8f"), ink.path("M372,304Q430,270 470,300Q440,350 372,304Z", "#8fd0dc"), ink.oval(488, 226, 8, 8, PAPER),
      ],
    },
    {
      id: "phone", name: "Cellphone", size: 0.4, grip: [300, 480],
      draw: ({ cut, ink }) => [
        cut.box(160, 30, 280, 540, 46, "#2a2a33"), ink.box(182, 80, 236, 430, 14, "#d5eef4"),
        ink.path("M204,120h150q18,0 18,18v50q0,18 -18,18h-110l-40,34Z", "#4f8a5b"), ink.path("M396,270h-140q-18,0 -18,18v50q0,18 18,18h100l40,34Z", "#f2b84b"),
        ink.line("M228,150h112M228,176h70M262,300h108M262,328h60", PAPER, 10), ink.box(204, 440, 192, 40, 20, PAPER), ink.oval(300, 540, 12, 12, "#8b97a3"),
      ],
    },
    {
      id: "big-dictionary", name: "Malaking diksiyonaryo", size: 0.7, grip: [300, 520],
      draw: ({ cut, ink }) => [
        cut.box(80, 70, 430, 480, 20, "#24496f"), cut.box(110, 440, 410, 90, 10, "#fff3cf"), ink.line("M120,466H510M120,490H510M120,512H510", "#d3bd8f", 6),
        ...[[120, "#d9553f"], [210, "#f6c445"], [300, "#4f8a5b"]].map(([y, c]) => cut.box(490, y, 50, 60, 6, c)), cut.box(80, 50, 430, 400, 20, "#2f5f8f"), ink.box(80, 50, 64, 400, 20, "#d9553f"),
        ink.path("M200,140h130q20,0 20,20v60q0,20 -20,20h-60l-40,36v-36h-30q-20,0 -20,-20v-60q0,-20 20,-20Z", "#f6c445"),
        ink.path("M450,260h-110q-20,0 -20,20v50q0,20 20,20h50l36,34v-34h24q20,0 20,-20v-50q0,-20 -20,-20Z", PAPER),
      ],
    },
  ],
};
