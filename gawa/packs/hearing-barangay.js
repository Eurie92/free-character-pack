// Hearing sa Barangay: tiny neighbourhood fights, treated like the biggest case in the country. Fiction, comedy.
const PAPER = "#fffaf0", WOOD = "#a86b45";
const chair = ({ cut, ink }, x, y, k, c) => [
  cut.box(x - 62 * k, y - 330 * k, 20 * k, 330 * k, 8, c), cut.box(x + 42 * k, y - 330 * k, 20 * k, 330 * k, 8, c),
  cut.box(x - 70 * k, y - 340 * k, 140 * k, 150 * k, 22, c),
  ink.line(`M${x - 34 * k},${y - 310 * k}v${90 * k}M${x},${y - 310 * k}v${90 * k}M${x + 34 * k},${y - 310 * k}v${90 * k}`, "#fff3cf", 9 * k),
  cut.box(x - 80 * k, y - 170 * k, 160 * k, 34 * k, 12, c),
];

export default {
  slug: "hearing-barangay",
  name: "Hearing sa Barangay",
  line: "Maliit na away. Malaking hearing.",
  color: "#2f8f83",
  cast: [
    {
      id: "kap-luming", name: "Kap Luming", role: "Kalmadong kapitana", build: "tall", skin: "#fffdf6", brown: "#a86b45", mood: "neutral",
      hair: { style: "lowbun", color: "#8d8791" }, face: { glasses: "#2a1b26", wrinkles: true, lips: "#a8404c" },
      top: { style: "blouse", color: "#2f8f83", accent: "#f3ead8" }, bottom: { style: "pants", color: "#29495a" }, shoes: { color: "#5b3a2e" },
      extras: [{ style: "earrings", color: "#fffaf0" }],
      custom: {
        back: (m, { cut, ink }) => {
          const x = m.cx, t = (v) => m.T(v);
          return [
            cut.path(`M${x + 40},${t(0.95)}L${x + 210},${t(-0.1)}l34,14L${x + 84},${t(1)}Z`, "#8a4f35"),
            cut.path(`M${x + 212},${t(0.02)}C${x + 20},${t(-0.25)} ${x + 70},${t(-1.05)} ${x + 372},${t(-1.15)}C${x + 600},${t(-0.85)} ${x + 520},${t(-0.05)} ${x + 212},${t(0.02)}Z`, "#f2b84b"),
            ink.line(`M${x + 222},${t(-0.04)}L${x + 358},${t(-1.02)}M${x + 222},${t(-0.04)}L${x + 220},${t(-0.8)}M${x + 222},${t(-0.04)}L${x + 470},${t(-0.74)}M${x + 222},${t(-0.04)}L${x + 478},${t(-0.34)}`, "#c9822f", 11),
          ];
        },
      },
    },
    {
      id: "aling-bebang", name: "Aling Bebang", role: "Laging may reklamo at ebidensya", build: "wide", skin: "#fffdf6", brown: "#c98c5f", mood: "angry",
      hair: { style: "curly", color: "#3a2421" }, face: { lips: "#c2455a", mole: true },
      top: { style: "duster", color: "#8a4a9c", accent: "#f6d3e4" }, shoes: { style: "tsinelas", color: "#f2a541" },
      extras: [{ style: "curlers", color: "#f08a5d", accent: "#fff3cf" }],
      custom: {
        front: (m, { cut, ink }) => {
          const x = m.cx, y = m.T(0.2);
          return [
            cut.poly([[x - 96, y + 10], [x - 74, y - 62], [x + 70, y - 34], [x + 60, y + 60]], PAPER),
            cut.poly([[x - 40, y + 10], [x + 6, y - 82], [x + 116, y - 30], [x + 70, y + 60]], "#cfe3ee"),
            cut.box(x - 122, y - 4, 104, 44, 12, "#f0c05a"), cut.box(x - 122, y + 14, 244, 280, 14, "#f0c05a"),
            ink.box(x - 80, y + 90, 160, 78, 8, PAPER), ink.line(`M${x - 56},${y + 116}h112M${x - 56},${y + 142}h70`, "#8b7f8a", 11),
            ink.line(`M${x - 118},${y + 218}h236`, "#d8483f", 15), cut.box(x + 66, y + 32, 40, 82, 6, "#f08a5d"),
          ];
        },
      },
    },
    {
      id: "totoy-saksi", name: "Totoy Saksi", role: "Saksi na kalahati lang ang nakita", build: "kid", skin: "#fffdf6", brown: "#7c4c32", mood: "shock",
      hair: { style: "spiky", color: "#231716" }, face: { eyes: "big" },
      top: { style: "tee", color: "#f6c445", accent: "#e2705f", pattern: "stripes" }, bottom: { style: "shorts", color: "#3f6fb5" }, shoes: { style: "tsinelas", color: "#d8483f" },
      custom: {
        // Home-made binoculars, drawn over the arms so they stay readable when small.
        over: (m, { cut, ink }) => {
          const x = m.cx, y = m.T(0.22);
          return [
            ink.line(`M${x - 74},${m.T(0)}L${x - 60},${y}M${x + 74},${m.T(0)}L${x + 60},${y}`, "#2a1b26", 11),
            ...[-1, 1].flatMap((k) => [
              cut.box(x + k * 66 - 58, y - 16, 116, 170, 18, "#f3ead8"), ink.box(x + k * 66 - 58, y + 24, 116, 30, 0, "#d8483f"),
              cut.oval(x + k * 66, y + 150, 70, 48, "#2f4a5a"), ink.oval(x + k * 66, y + 150, 50, 32, "#8fd0dc"),
            ]),
            cut.box(x - 24, y + 66, 48, 40, 8, "#2f4a5a"),
          ];
        },
      },
    },
  ],
  places: [
    {
      id: "barangay-hall", name: "Mesa ng barangay",
      draw: ({ cut, ink, dark }) => [
        ink.box(0, 0, 1080, 1920, 0, "#d3e6cf"), ink.box(0, 900, 1080, 480, 0, "#8fbf9f"), ink.box(0, 884, 1080, 22, 0, PAPER),
        ink.box(0, 1370, 1080, 550, 0, "#cf9a6c"),
        ...[1500, 1640, 1790].map((y) => ink.box(0, y, 1080, 7, 0, "#b98556")), ...[180, 460, 760].map((x) => ink.box(x, 1370, 7, 550, 0, "#b98556")),
        cut.box(60, 340, 330, 400, 10, WOOD), ink.box(82, 362, 286, 356, 4, "#bfe3ee"),
        ink.path("M82,718V620Q150,540 220,620Q290,550 368,630V718Z", "#6fa35d"), ...[430, 500, 570, 640].map((y) => ink.box(82, y, 286, 12, 0, PAPER)),
        cut.box(470, 360, 420, 330, 12, WOOD), ink.box(490, 380, 380, 290, 4, "#d9b382"),
        ...[[510, 400, PAPER], [630, 410, "#f6c445"], [750, 396, PAPER], [520, 540, "#a9d8e6"], [648, 550, PAPER], [762, 532, "#f3a6a0"]].flatMap(([x, y, c]) => [
          cut.box(x, y, 94, 112, 4, c), ink.oval(x + 47, y + 12, 8, 8, "#d8483f"),
          ink.line(`M${x + 16},${y + 44}h62M${x + 16},${y + 64}h62M${x + 16},${y + 84}h36`, dark(c, 0.3), 6),
        ]),
        cut.box(976, 480, 20, 900, 8, "#5f6b73"), cut.oval(986, 460, 88, 88, "#e8edf0"),
        ...[0, 1, 2].map((i) => ink.oval(986 + 40 * Math.cos(i * 2.09), 460 + 40 * Math.sin(i * 2.09), 34, 28, "#5aa9c4")), ink.oval(986, 460, 18, 18, "#2a1b26"),
        cut.box(926, 1360, 120, 30, 14, "#5f6b73"),
        ...chair({ cut, ink }, 120, 1390, 1.15, "#4f8fc9"),
        cut.box(200, 1060, 700, 46, 12, "#8a4f35"),
        cut.path("M220,1100H880L870,1330Q820,1306 765,1330Q710,1306 655,1330Q600,1306 545,1330Q490,1306 435,1330Q380,1306 325,1330Q280,1306 230,1330Z", "#d8483f"),
        ink.line("M222,1130H878", "#f6c445", 14), cut.box(300, 1024, 150, 38, 6, "#29495a"),
        cut.path("M700,1062V990h70v72Z", PAPER), ink.line("M770,1006q34,2 28,24t-28,14", PAPER, 10),
      ],
    },
    {
      id: "makitid-na-kalye", name: "Makitid na kalye",
      draw: ({ cut, ink }) => [
        ink.box(0, 0, 1080, 1920, 0, "#a9dbe4"), ink.oval(560, 420, 150, 46, "#e6f5f2"), ink.oval(650, 390, 100, 46, "#e6f5f2"),
        cut.box(390, 640, 330, 760, 0, "#e9b48a"), cut.poly([[370, 650], [555, 520], [740, 650]], "#b5543f"),
        cut.box(500, 880, 120, 150, 6, "#5b8fa0"), ink.line("M560,880v150M500,955h120", PAPER, 9),
        cut.poly([[0, 250], [340, 440], [340, 1390], [0, 1500]], "#e2806a"), cut.poly([[0, 190], [380, 420], [380, 480], [0, 280]], "#8a4f35"),
        cut.poly([[70, 560], [240, 610], [240, 830], [70, 830]], "#4a2f2a"),
        ink.poly([[86, 584], [150, 602], [150, 815], [86, 815]], "#f6d27a"), ink.poly([[164, 606], [226, 624], [226, 815], [164, 815]], "#f6d27a"),
        cut.poly([[90, 980], [250, 990], [250, 1418], [90, 1470]], "#2f8f83"), ink.oval(226, 1210, 11, 11, "#f6c445"),
        cut.poly([[1080, 220], [760, 430], [760, 1390], [1080, 1500]], "#6fb0a6"), cut.poly([[1080, 150], [720, 400], [720, 465], [1080, 250]], "#c2584a"),
        cut.poly([[850, 600], [1020, 550], [1020, 800], [850, 810]], "#4a2f2a"), ink.poly([[866, 620], [1004, 578], [1004, 786], [866, 794]], "#fff0c2"),
        ink.line("M935,600V790M866,705L1004,690", "#4a2f2a", 9), cut.poly([[820, 1000], [960, 990], [960, 1450], [820, 1410]], "#a8534a"),
        ink.poly([[340, 1385], [760, 1385], [1080, 1490], [1080, 1920], [0, 1920], [0, 1490]], "#b9b3a6"),
        ink.poly([[525, 1400], [565, 1400], [585, 1500], [505, 1500]], "#d6d1c4"), ink.poly([[495, 1560], [595, 1560], [625, 1720], [465, 1720]], "#d6d1c4"),
        ink.line("M0,300Q540,470 1080,270M0,340Q540,540 1080,330", "#4a4550", 7), ink.line("M300,700Q540,780 800,690", PAPER, 8),
        cut.poly([[370, 722], [450, 740], [444, 850], [360, 834]], "#f6c445"), cut.poly([[480, 746], [590, 750], [586, 868], [484, 864]], "#8a4a9c"), cut.poly([[620, 748], [710, 726], [724, 830], [630, 852]], PAPER),
        ...[[296, 1400], [800, 1410]].flatMap(([x, y]) => [cut.oval(x - 18, y - 96, 26, 46, "#5c9a55"), cut.oval(x + 20, y - 100, 26, 48, "#75b264"), cut.box(x - 34, y - 60, 68, 66, 8, "#d8483f")]),
      ],
    },
  ],
  props: [
    {
      id: "logbook", name: "Logbook", size: 0.5, grip: [300, 520],
      draw: ({ cut, ink }) => [
        cut.box(120, 60, 380, 480, 14, PAPER), cut.box(100, 45, 380, 480, 16, "#24596b"), ink.box(100, 45, 60, 480, 16, "#d8483f"),
        ink.box(210, 130, 220, 110, 10, "#fff3cf"), ink.line("M236,168h168M236,204h100", "#8b7f8a", 14), cut.path("M380,525v45l24,-20l24,20v-45Z", "#f6c445"),
      ],
    },
    {
      id: "plastic-chair", name: "Upuang plastik", size: 0.6, grip: [300, 60],
      draw: ({ cut, ink }) => [
        cut.poly([[150, 330], [196, 330], [168, 560], [124, 560]], "#3a78b0"), cut.poly([[404, 330], [450, 330], [476, 560], [432, 560]], "#3a78b0"),
        cut.path("M150,340L170,60Q300,20 430,60L450,340Z", "#4f8fc9"), ...[215, 284, 353].map((x) => ink.box(x, 95, 32, 180, 14, "#fbeed8")),
        cut.box(120, 320, 360, 66, 26, "#5fa3dc"), cut.poly([[205, 384], [245, 384], [235, 540], [195, 540]], "#4f8fc9"), cut.poly([[355, 384], [395, 384], [405, 540], [365, 540]], "#4f8fc9"),
      ],
    },
    {
      id: "evidence-bag", name: "Supot ng ebidensya", size: 0.5, grip: [300, 70],
      draw: ({ cut, ink }) => [
        cut.box(110, 50, 380, 500, 26, "#d5ecf0"), ink.box(110, 50, 380, 62, 24, "#d8483f"), ink.line("M130,130H470", "#8fc3cf", 10),
        cut.path("M250,200Q300,160 350,200Q376,300 350,400Q344,500 300,505Q256,500 250,400Q224,300 250,200Z", "#f2a541"),
        ink.line("M300,225L252,330M300,225L348,330", "#2f8f83", 26), ink.line("M150,170V480", "#ffffff", 16),
      ],
    },
  ],
};
