// Bahay Gulo: one house, one strict mother, one sleepy son, one cousin who borrows everything. Fiction, family comedy. The slipper is never used on anyone.
export default {
  slug: "bahay-gulo", name: "Bahay Gulo", line: "Isang bahay. Isang bilin. Walang sumunod.",
  color: "#3f9b6c",
  cast: [
    { id: "nanay-bilin", name: "Nanay Bilin", role: "Strict na nanay na mahaba ang bilin", build: "elder", skin: "#fffdf6", brown: "#b97a4e", mood: "suspicious",
      hair: { style: "bun", color: "#33222a" }, face: { browW: 18, lashes: true, lips: "#b23a48" },
      top: { style: "duster", color: "#3f9b6c", accent: "#fff3cf" }, shoes: { style: "tsinelas", color: "#f2a541" },
      extras: [{ style: "curlers", color: "#ef6f94", accent: "#b83b63" }, { style: "earrings", color: "#f6c445" }],
      custom: { over: (m, { cut, ink }) => { const x = m.cx - 40, y = m.T(0.5); return [cut.path(`M${x - 60},${y}h130v${1390 - y}q-16,60 -70,60q-60,0 -60,-50q0,-34 34,-34q24,0 24,22`, "#fffaf0"), ...Array.from({ length: 8 }, (_, i) => ink.line(`M${x - 32},${y + 50 + i * 60}h${[70, 50, 74, 40][i % 4]}`, i % 3 ? "#8b7f8a" : "#d8483f", 10)), cut.box(x - 86, y - 24, 182, 44, 12, "#2f7a54")]; } } },
    { id: "antok", name: "Antok", role: "Anak na laging tulog", build: "tall", skin: "#fffdf6", brown: "#d2a077", mood: "suspicious",
      hair: { style: "spiky", color: "#2b2330" }, face: { noBrows: true },
      top: { style: "tee", color: "#7a86d1", accent: "#dfe3fa", pattern: "stripes" }, bottom: { style: "pants", color: "#4a4f8c" }, shoes: { style: "none" },
      extras: [{ style: "cape", color: "#c7b4e6" }],
      custom: {
        headBack: (m, { cut, ink }) => { const [x, y] = m.P(0, -0.34); return [cut.path(`M${x - 300},${y - 190}Q${x},${y - 240} ${x + 300},${y - 190}Q${x + 256},${y} ${x + 300},${y + 190}Q${x},${y + 236} ${x - 300},${y + 190}Q${x - 256},${y} ${x - 300},${y - 190}Z`, "#fffaf0"), ink.line(`M${x - 236},${y - 180}Q${x - 206},${y} ${x - 236},${y + 178}M${x - 196},${y - 188}Q${x - 170},${y} ${x - 196},${y + 184}M${x + 236},${y - 180}Q${x + 206},${y} ${x + 236},${y + 178}M${x + 196},${y - 188}Q${x + 170},${y} ${x + 196},${y + 184}`, "#7a86d1", 11)]; },
        hat: (m, { cut, ink }) => [cut.path(`M${m.P(-1.02, -0.72)}Q${m.P(0, -0.98)} ${m.P(1.02, -0.72)}L${m.P(0.98, -0.36)}Q${m.P(0.45, -0.18)} ${m.P(0, -0.46)}Q${m.P(-0.45, -0.18)} ${m.P(-0.98, -0.36)}Z`, "#5b3f8c"), ink.line(`M${m.P(-0.66, -0.56)}q28,24 56,0M${m.P(0.3, -0.56)}q28,24 56,0`, "#f3ead8", 9)],
      } },
    { id: "pinsan-hiram", name: "Pinsan Hiram", role: "Pinsan na hinihiram lahat", build: "adult", headSize: 0.94, skin: "#fffdf6", brown: "#83502f", mood: "smug",
      hair: { style: "short", color: "#1f1720" }, face: { eyes: "big" },
      top: { style: "buttonup", color: "#f08a3c", accent: "#fff3cf" }, bottom: { style: "shorts", color: "#a63d57" }, shoes: { color: "#f6c445" },
      custom: {
        back: (m, { cut, ink }) => [cut.box(800, 420, 30, 480, 10, "#8f97a3"), cut.oval(815, 380, 142, 142, "#5aa7c9"), ink.oval(815, 380, 116, 116, "#e6f3f7"), ...[0, 120, 240].map((d) => { const a = (d * Math.PI) / 180, b = a + 0.9; return ink.path(`M815,380Q${815 + 118 * Math.cos(a)},${380 + 118 * Math.sin(a)} ${815 + 100 * Math.cos(b)},${380 + 100 * Math.sin(b)}Z`, "#5aa7c9"); }), ink.oval(815, 380, 22, 22, "#d8483f")],
        front: (m, { cut, ink }) => [ink.line(`M${m.cx - 116},${m.T(0.08)}Q${m.cx + 10},${m.T(0.42)} ${m.cx + 128},${m.T(0.84)}M${m.cx - 122},${m.T(0.2)}Q${m.cx - 10},${m.T(0.52)} ${m.cx + 116},${m.T(0.95)}`, "#fffaf0", 17), cut.box(m.cx + 4, m.T(0.5), 92, 62, 12, "#fffaf0"), ink.line(`M${m.cx + 34},${m.T(0.5) + 20}v22M${m.cx + 66},${m.T(0.5) + 20}v22`, "#2a1b26", 9)],
        hat: (m, { cut, ink }) => [
          cut.path(`M${m.P(-0.42, -1.66)}Q${m.P(-0.4, -2.12)} ${m.P(0, -2.12)}Q${m.P(0.4, -2.12)} ${m.P(0.42, -1.66)}Q${m.P(0, -1.78)} ${m.P(-0.42, -1.66)}Z`, "#d8483f"), cut.oval(...m.P(0, -2.14), 24, 24, "#fffaf0"),
          cut.path(`M${m.P(-0.66, -1.16)}Q${m.P(-0.64, -1.78)} ${m.P(0, -1.78)}Q${m.P(0.64, -1.78)} ${m.P(0.66, -1.16)}Q${m.P(0, -1.32)} ${m.P(-0.66, -1.16)}Z`, "#3f7fd1"), cut.path(`M${m.P(-0.1, -1.26)}Q${m.P(0.7, -1.42)} ${m.P(1.3, -1.12)}Q${m.P(0.8, -1.02)} ${m.P(-0.1, -1.16)}Z`, "#2f5fa0"),
          cut.path(`M${m.P(-0.82, -0.62)}Q${m.P(-0.76, -1.36)} ${m.P(0, -1.36)}Q${m.P(0.76, -1.36)} ${m.P(0.82, -0.62)}Q${m.P(0, -0.8)} ${m.P(-0.82, -0.62)}Z`, "#e6c36a"), ink.line(`M${m.P(-0.76, -0.82)}Q${m.P(0, -1.0)} ${m.P(0.76, -0.82)}`, "#a63d57", 22), cut.path(`M${m.P(-1.6, -0.5)}Q${m.P(0, -1.0)} ${m.P(1.6, -0.5)}Q${m.P(0, -0.44)} ${m.P(-1.6, -0.5)}Z`, "#e6c36a")],
      } },
  ],
  places: [
    { id: "sala", name: "Sala", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#fbe3c0"), ...[0, 1, 2, 3, 4, 5, 6].map((i) => ink.box(i * 160, 0, 70, 1360, 0, "#f8d9ad")), ink.box(0, 1350, 1080, 570, 0, "#b5673f"), ink.line("M0,1450H1080M0,1590H1080M0,1770H1080M300,1350V1450M700,1350V1450M150,1450V1590M560,1450V1590M900,1450V1590", "#9a5433", 8),
      cut.box(60, 380, 330, 420, 8, "#8a5a3c"), ink.box(84, 404, 282, 372, 0, "#bfe6ee"), ink.path("M84,680q90,-70 170,-20t112,-20v136H84Z", "#8fc08a"), ink.line("M225,404V776M84,590H366", "#8a5a3c", 13), cut.path("M30,350H200Q190,620 60,840H30Z", "#e0705f"), cut.path("M420,350H280Q290,620 390,840H420Z", "#e0705f"), cut.box(10, 336, 430, 26, 12, "#8a5a3c"),
      cut.box(520, 380, 150, 190, 6, "#d9a441"), ink.box(540, 400, 110, 150, 0, "#fffaf0"), ink.path("M556,550q0,-56 39,-56t39,56Z", "#3f7fd1"), ink.oval(595, 460, 26, 28, "#a86b45"), cut.box(700, 380, 210, 150, 6, "#d9a441"), ink.box(718, 398, 174, 114, 0, "#fffaf0"), ink.line("M745,430h120M760,458h90M775,486h60", "#8b7f8a", 9), cut.oval(860, 494, 18, 18, "#d8483f"),
      cut.box(560, 700, 460, 300, 16, "#3a3238"), ink.box(584, 724, 412, 240, 8, "#6fa8bf"), ink.line("M640,860l60,-80M700,880l100,-120", "#a9d3e0", 14), cut.path("M600,700q90,60 180,0q100,60 200,0v-14H600Z", "#fffaf0"),
      cut.box(520, 1010, 540, 340, 10, "#a0603c"), ink.box(546, 1040, 236, 280, 6, "#854b2d"), ink.box(800, 1040, 236, 280, 6, "#854b2d"), ink.oval(764, 1180, 9, 9, "#f6c445"), ink.oval(818, 1180, 9, 9, "#f6c445"),
      cut.box(-30, 1010, 480, 230, 30, "#3f9b6c"), cut.path("M60,1006h260v110q-30,40 -65,0q-32,40 -65,0q-32,40 -65,0q-30,40 -65,0Z", "#fffaf0"), cut.box(-30, 1190, 500, 100, 30, "#58b585"), cut.box(420, 1110, 60, 260, 20, "#7a4a33"), cut.box(-10, 1290, 440, 60, 8, "#7a4a33"),
      ink.oval(560, 1640, 460, 130, "#e6b04f"), ink.oval(560, 1640, 380, 100, "#d8483f"), ink.oval(560, 1640, 300, 72, "#fbe3c0")] },
    { id: "kusina", name: "Kusina", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#cfe8d8"), ...[0, 1, 2, 3].map((r) => ink.line(`M0,${760 + r * 90}H1080`, "#a9cfb8", 6)), ink.line("M90,760V1050M270,760V1050M450,760V1050M630,760V1050", "#a9cfb8", 6), ink.box(0, 1350, 1080, 570, 0, "#e3c391"), ink.line("M0,1480H1080M0,1660H1080M240,1350L120,1920M540,1350V1920M840,1350L960,1920", "#cda973", 7),
      cut.box(112, 490, 36, 220, 16, "#a0603c"), cut.oval(130, 420, 58, 84, "#a0603c"), cut.box(228, 340, 18, 130, 8, "#a0603c"), cut.box(262, 340, 18, 130, 8, "#a0603c"), cut.box(296, 340, 18, 130, 8, "#a0603c"), cut.box(253, 490, 36, 220, 16, "#a0603c"), cut.box(228, 440, 86, 70, 26, "#a0603c"),
      cut.box(390, 350, 210, 290, 6, "#fffaf0"), ink.box(390, 350, 210, 80, 6, "#d8483f"), ...[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => ink.box(412 + c * 44, 456 + r * 56, 28, 32, 4, r === 1 && c === 2 ? "#f2a541" : "#d9cdbb"))),
      cut.box(770, 390, 220, 112, 20, "#c9865a"), ink.line("M790,430H970M790,466H970", "#a0603c", 9), cut.box(730, 500, 320, 870, 26, "#f2f5f4"), ink.line("M730,790H1050", "#b9c7c4", 12), cut.box(760, 640, 22, 110, 10, "#8f97a3"), cut.box(760, 840, 22, 160, 10, "#8f97a3"), ...[[860, 590, "#d8483f"], [930, 640, "#f6c445"], [870, 700, "#3f7fd1"]].map(([x, y, c]) => cut.oval(x, y, 24, 24, c)), cut.box(900, 850, 100, 120, 4, "#ffe27a"), ink.line("M918,884h62M918,912h44M918,940h56", "#8b7f5a", 7),
      cut.box(0, 1080, 700, 280, 0, "#3f9b6c"), ...[0, 1, 2].map((i) => ink.box(26 + i * 226, 1110, 196, 220, 10, "#58b585")), cut.box(-20, 1040, 740, 44, 8, "#8f6b52"),
      cut.box(50, 976, 330, 66, 10, "#4a4550"), ink.oval(120, 1010, 16, 16, "#d8483f"), ink.oval(310, 1010, 16, 16, "#d8483f"), cut.box(110, 850, 210, 120, 22, "#c9ced6"), cut.box(94, 836, 242, 26, 12, "#aab1bb"), cut.oval(215, 828, 20, 16, "#3a3238"), ink.line("M150,790q-20,-30 0,-60M260,790q-20,-30 0,-60", "#ffffff", 12),
      ...[450, 510, 570].map((x, i) => cut.oval(x, 976, 32, 60, ["#fffaf0", "#ffd27a", "#fffaf0"][i])), cut.box(420, 1000, 230, 42, 8, "#d8483f")] },
  ],
  props: [
    { id: "house-slipper", name: "Tsinelas", size: 0.45, grip: [300, 480], draw: ({ cut, ink }) => [cut.path("M300,40C420,40 440,170 410,290C390,380 420,430 400,500C380,580 220,580 200,500C180,430 210,380 190,290C160,170 180,40 300,40Z", "#f2a541"), ink.path("M300,76C390,76 402,176 378,284C360,370 384,430 368,490C350,540 250,540 232,490C216,430 240,370 222,284C198,176 210,76 300,76Z", "#ffd27a"), ink.line("M300,140Q230,200 206,320M300,140Q370,200 394,320", "#d8483f", 34), cut.oval(300, 140, 22, 22, "#b8332f"), ink.line("M260,430h80M256,460h88", "#f2a541", 10)] },
    { id: "wrapped-remote", name: "Remote na may plastic", size: 0.45, grip: [300, 440], draw: ({ cut, ink }) => [cut.box(200, 50, 200, 500, 46, "#3a3238"), ink.oval(300, 116, 30, 30, "#d8483f"), ...[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => ink.oval(244 + c * 56, 196 + r * 58, 18, 18, r === 3 ? "#f6c445" : "#c9ced6"))), ink.box(232, 440, 136, 50, 20, "#6b6470"), ink.path("M170,30L430,20L444,560L160,574Z", "#dff3fa", 0.3), ink.line("M176,60l60,-34M424,520l-60,44M186,300l18,60M412,120l-16,70", "#ffffff", 9)] },
    { id: "rice-pot", name: "Kaldero", size: 0.6, grip: [300, 400], draw: ({ cut, ink }) => [cut.path("M130,230q170,-190 340,0Z", "#fffaf0"), ink.line("M210,190l16,-8M270,150l18,4M330,176l16,-6M390,200l-16,-8M290,200l14,6", "#d9cdbb", 9), cut.box(50, 280, 90, 50, 22, "#8f97a3"), cut.box(460, 280, 90, 50, 22, "#8f97a3"), cut.path("M110,240H490L470,470Q460,540 390,540H210Q140,540 130,470Z", "#c9ced6"), cut.box(90, 218, 420, 44, 20, "#e2e6ea"), ink.path("M126,420l346,0l-6,56Q456,536 390,536H210Q144,536 136,476Z", "#5a5560"), ink.line("M170,300v80", "#f4f7f9", 18)] },
  ],
};
