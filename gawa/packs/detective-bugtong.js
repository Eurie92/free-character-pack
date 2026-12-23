// Detective Bugtong: one old riddle, three clues, five seconds to answer. Mystery, comedy.
const GOLD = "#f2b84b", WOOD = "#8a4f35", WIN = "#f7e8c4";

export default {
  slug: "detective-bugtong",
  name: "Detective Bugtong",
  line: "Isang lumang bugtong. Tatlong clue. Limang segundo.",
  color: "#6a4a86",
  cast: [
    {
      id: "inspektor-tuldok", name: "Inspektor Tuldok", role: "Pinakamaliit na detective", build: "tiny", skin: "#fffdf6", brown: "#b97a4e", mood: "suspicious",
      hair: { style: "short", color: "#2b1c1a" }, hat: { style: "fedora", color: "#c79a5b", accent: "#5b3a2e" }, face: { mustache: "#2b1c1a", eyes: "big" },
      top: { style: "coat", color: "#c79a5b", accent: "#fff3cf" }, bottom: { style: "pants", color: "#5b3a2e" }, shoes: { color: "#3a2421" },
      custom: {
        back: (m, { cut, ink }) => {
          const x = m.cx + 330, y = m.head.y - 290;
          return [
            cut.path(`M${m.cx + 60},${m.T(1.1)}L${m.cx + 226},${y + 200}l46,22L${m.cx + 116},${m.T(1.18)}Z`, WOOD),
            cut.oval(x, y, 226, 226, "#5b3a2e"), ink.oval(x, y, 184, 184, "#bfe3ee"),
            ink.path(`M${x - 120},${y}Q${x - 110},${y - 110} ${x - 10},${y - 130}Q${x - 80},${y - 80} ${x - 84},${y + 10}Z`, "#ffffff"),
          ];
        },
      },
    },
    {
      id: "lola-clue", name: "Lola Clue", role: "Alam ang sagot, ayaw sabihin", build: "elder", skin: "#fffdf6", brown: "#8f5a3a", mood: "smug",
      hair: { style: "bun", color: "#d9d4da" }, face: { wrinkles: true, glasses: "#3a2421", lips: "#a8404c" },
      top: { style: "duster", color: "#7a5296", accent: "#f3d9ef" }, shoes: { style: "tsinelas", color: "#2f8f83" },
      custom: {
        headBack: (m, { cut, ink }) => {
          const [x, y] = m.P(0, -1.36);
          return [
            ink.line(`M${x - 150},${y + 50}L${x + 120},${y - 44}`, GOLD, 24), ink.line(`M${x - 138},${y + 46}l14,36M${x - 98},${y + 32}l12,32`, GOLD, 20),
            cut.oval(x + 150, y - 54, 48, 48, GOLD), ink.oval(x + 150, y - 54, 22, 22, "#fbeed8"),
          ];
        },
        front: (m, { cut, ink }) => {
          const x = m.cx, y = m.T(0.36);
          return [
            ink.line(`M${x - 78},${m.T(0.02)}L${x - 40},${y - 10}M${x + 78},${m.T(0.02)}L${x + 40},${y - 10}`, "#8d8791", 17),
            ink.line(`M${x - 44},${y + 26}V${y - 14}Q${x},${y - 76} ${x + 44},${y - 14}V${y + 26}`, "#6b6470", 24),
            cut.box(x - 82, y + 14, 164, 138, 24, GOLD), ink.oval(x, y + 68, 21, 21, "#5b3a2e"), ink.box(x - 9, y + 72, 18, 48, 6, "#5b3a2e"),
          ];
        },
      },
    },
    {
      id: "hula-manok", name: "Hula", role: "Manok na laging mali ang hula", kind: "animal", build: "adult", skin: "#f3ead8", mood: "happy",
      gloves: "#e4d5b8", shoes: { style: "claws", color: GOLD },
      animal: { snout: "beak", tail: "feathers", snoutColor: "#f2953c", tailColor: "#2f8f83" }, face: { eyes: "big", cheeks: "#f08a7d" },
      custom: {
        // The comb is a question mark: a hook, and the head is its dot.
        headBack: (m, { ink }) => {
          const [x, y] = m.P(0, -1.0);
          return [ink.line(`M${x},${y + 30}V${y - 40}Q${x + 4},${y - 80} ${x + 50},${y - 106}Q${x + 92},${y - 150} ${x + 50},${y - 200}Q${x - 20},${y - 246} ${x - 76},${y - 172}`, "#d8293a", 56)];
        },
        front: (m, { cut, ink }) => {
          const y = m.T(0.5);
          return [cut.oval(m.cx, y, 108, 108, "#d8293a"), ink.oval(m.cx, y, 88, 88, "#fffaf0"), ink.line(`M${m.cx - 42},${y - 42}l84,84m0,-84l-84,84`, "#d8293a", 28)];
        },
      },
    },
  ],
  places: [
    {
      id: "lumang-sala", name: "Lumang sala",
      draw: ({ cut, ink }) => [
        ink.box(0, 0, 1080, 1920, 0, "#c98f5c"), ...[1, 2, 3, 4, 5].map((i) => ink.box(i * 180 - 4, 0, 8, 1370, 0, "#b27a4a")),
        ink.box(0, 1180, 1080, 190, 0, WOOD), ink.box(0, 1172, 1080, 18, 0, "#e0ad77"),
        ink.box(0, 1370, 1080, 550, 0, "#a3633b"), ...[1450, 1550, 1670, 1800].map((y) => ink.box(0, y, 1080, 7, 0, WOOD)),
        cut.box(330, 350, 420, 560, 8, WOOD), ink.box(354, 374, 372, 512, 2, WIN),
        ...[1, 2, 3].map((i) => ink.box(350 + i * 93, 374, 10, 512, 0, WOOD)), ...[1, 2, 3, 4].map((i) => ink.box(354, 370 + i * 102, 372, 10, 0, WOOD)),
        cut.path("M300,330H440Q420,640 300,900Z", "#e8d3b0"), cut.path("M780,330H640Q660,640 780,900Z", "#e8d3b0"), cut.box(280, 312, 520, 30, 14, "#5b3a2e"),
        ...[[60, 420, "#7a5296"], [850, 400, "#2f8f83"]].flatMap(([x, y, c]) => [
          cut.box(x, y, 170, 210, 8, GOLD), ink.box(x + 20, y + 20, 130, 170, 2, "#f3ead8"),
          ink.path(`M${x + 34},${y + 188}Q${x + 85},${y + 100} ${x + 136},${y + 188}Z`, c), ink.oval(x + 85, y + 88, 34, 40, c),
        ]),
        cut.box(820, 1150, 24, 250, 6, "#5b3a2e"), cut.box(1006, 1150, 24, 250, 6, "#5b3a2e"), cut.box(800, 1120, 250, 34, 8, "#5b3a2e"),
        cut.path("M880,1120Q850,1040 905,1000V970h40v30Q1000,1040 970,1120Z", "#4f8fc9"), ...[[890, 940], [930, 910], [970, 944]].map(([x, y]) => cut.oval(x, y, 34, 34, "#e2705f")),
        cut.path("M70,900Q150,860 230,900L240,1190H60Z", "#6f3f2a"), ink.box(88, 930, 124, 230, 6, "#d9ab6a"),
        ink.line("M110,935V1155M140,935V1155M170,935V1155M92,1000H210M92,1070H210", "#b98548", 7),
        cut.box(40, 1180, 230, 36, 14, "#6f3f2a"), ink.line("M80,1216V1370M230,1216V1370", "#6f3f2a", 20), ink.line("M20,1350Q155,1440 300,1350", "#6f3f2a", 22),
      ],
    },
    {
      id: "likod-bahay", name: "Likod-bahay",
      draw: ({ cut, ink }) => [
        ink.box(0, 0, 1080, 1920, 0, "#f6d9a8"), cut.oval(300, 470, 100, 100, "#f2955c"), cut.path("M-20,820Q200,640 440,780T1100,720V1200H-20Z", "#a9bf7a"),
        ...Array.from({ length: 14 }, (_, i) => cut.box(i * 80 - 10, 880 + (i % 3) * 16, 62, 510, 24, ["#c9a55a", "#d9b76c", "#bd9850"][i % 3])),
        ink.box(0, 990, 1080, 26, 0, "#8a5a38"), ink.box(0, 1220, 1080, 26, 0, "#8a5a38"),
        cut.path("M836,1390Q850,900 830,560h50Q890,900 900,1390Z", "#9a8a6a"),
        ...[[-190, 30], [-150, -110], [0, -180], [150, -120], [180, 30]].map(([x, y]) => cut.path(`M845,580Q${855 + x * 0.4},${520 + y} ${855 + x},${560 + y}l${x < 0 ? 10 : -10},56l${x < 0 ? 34 : -34},-16l4,48Q${855 + x * 0.3},${590 + y * 0.4} 865,580Z`, "#5c9a45")),
        ...[[820, 640], [894, 636], [856, 690]].map(([x, y]) => cut.oval(x, y, 36, 52, "#f2a541")),
        cut.box(96, 1286, 22, 100, 4, WOOD), cut.box(292, 1286, 22, 100, 4, WOOD), cut.box(80, 1120, 250, 170, 8, "#a86b45"), cut.poly([[50, 1130], [205, 1010], [360, 1130]], "#d8483f"),
        ink.path("M150,1290V1210Q205,1150 260,1210V1290Z", "#3a2421"),
        ink.box(0, 1376, 1080, 544, 0, "#b98a56"), ink.path("M0,1376Q270,1430 540,1384T1080,1390V1366H0Z", "#6fa35d"),
        ...[[140, 1520], [880, 1500], [420, 1660], [780, 1760]].map(([x, y]) => ink.oval(x, y, 54, 13, "#a37543")),
        cut.path("M960,1390Q900,1300 950,1220V1190h80v30Q1080,1300 1020,1390Z", "#8f4f35"), cut.box(938, 1172, 104, 26, 10, "#6f3f2a"),
      ],
    },
  ],
  props: [
    {
      id: "magnifier", name: "Magnifier", size: 0.5, grip: [470, 490],
      draw: ({ cut, ink }) => [cut.poly([[340, 372], [376, 336], [556, 512], [512, 556]], WOOD), cut.oval(240, 240, 200, 200, "#5b3a2e"), ink.oval(240, 240, 160, 160, "#bfe3ee"), ink.path("M120,240Q124,140 220,112Q160,164 156,244Z", "#ffffff")],
    },
    {
      id: "covered-basket", name: "Basket na may takip", size: 0.6, grip: [300, 70],
      draw: ({ cut, ink }) => [
        ink.line("M110,330Q120,60 300,60Q480,60 490,330", WOOD, 30), cut.path("M80,310H520L470,550H130Z", "#c98f4f"),
        ink.line("M104,390H496M118,460H482M190,330L210,540M300,330V540M410,330L390,540", "#9c6530", 13),
        cut.path("M60,320Q140,180 300,196Q460,180 540,320Q500,372 450,340Q400,390 340,346Q290,396 240,346Q180,390 140,340Q90,370 60,320Z", "#d8483f"),
        ...[[180, 280], [300, 250], [420, 280], [240, 316], [360, 316]].map(([x, y]) => ink.oval(x, y, 14, 14, "#fff3cf")),
      ],
    },
    {
      id: "clue-cards", name: "Clue cards", size: 0.55, grip: [300, 480],
      draw: ({ cut, ink }) => [
        cut.poly([[60, 190], [230, 110], [340, 450], [170, 520]], "#2f8f83"), cut.poly([[540, 190], [370, 110], [260, 450], [430, 520]], "#d8483f"),
        cut.box(200, 90, 200, 400, 18, "#fff3cf"), ink.box(220, 110, 160, 360, 10, "#7a5296"),
        ink.oval(300, 250, 50, 50, GOLD), ink.poly([[282, 280], [318, 280], [334, 390], [266, 390]], GOLD),
      ],
    },
  ],
};
