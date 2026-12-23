// Bansa-Bansaan: invented countries as people. Each one wears its own map as a hat. No real country, no real flag.
const at = (m, v) => { const [x, y] = m.P(0, v), s = m.s; return { x, y, s, q: (a, b) => `${(x + a * s).toFixed(1)},${(y + b * s).toFixed(1)}` }; };
export default {
  slug: "bansa-bansaan", name: "Bansa-Bansaan", line: "Tatlong bansang imbento. Isang dagat. Maraming tampuhan.",
  color: "#2b8c9e",
  cast: [
    { id: "isla-munti", name: "Isla Munti", role: "Maliit na isla", build: "kid", skin: "#fffdf6", brown: "#9c6240", mood: "happy", headSize: 1.06,
      hair: { style: "bob", color: "#2b1c1a" }, face: { eyes: "big", freckles: true },
      top: { style: "dress", color: "#28a3a8", accent: "#ffe08a" }, shoes: { style: "tsinelas", color: "#ee8f2f" },
      extras: [{ style: "necklace", color: "#fff3cf", accent: "#f08f6a" }],
      custom: { hat: (m, { cut, ink }) => { const { s, q } = at(m, -0.86); return [
        cut.path(`M${q(-250, 6)}Q${q(-200, -52)} ${q(-120, -36)}T${q(0, -44)}T${q(130, -38)}T${q(250, 6)}Q${q(120, 52)} ${q(0, 44)}Q${q(-130, 52)} ${q(-250, 6)}Z`, "#3f8fd1"),
        cut.path(`M${q(-170, -14)}Q${q(-150, -110)} ${q(-70, -104)}Q${q(-30, -180)} ${q(50, -150)}Q${q(150, -140)} ${q(170, -14)}Q${q(0, 22)} ${q(-170, -14)}Z`, "#f7dc9a"),
        cut.path(`M${q(-130, -30)}Q${q(-110, -96)} ${q(-54, -88)}Q${q(-16, -152)} ${q(46, -128)}Q${q(120, -120)} ${q(132, -30)}Q${q(0, 0)} ${q(-130, -30)}Z`, "#6fae45"),
        ink.line(`M${q(56, -90)}Q${q(76, -170)} ${q(50, -230)}`, "#8a5535", 18 * s),
        ...[[-96, 6], [-66, -60], [30, -80], [96, -34], [84, 34]].map(([a, b]) => cut.path(`M${q(50, -230)}Q${q(50 + a * 0.6, -266 + b * 0.8)} ${q(50 + a, -220 + b)}Q${q(50 + a * 0.4, -220 + b * 0.4)} ${q(50, -230)}Z`, "#2f7d4f")),
        ink.line(`M${q(-206, 6)}q${20 * s},${-14 * s} ${40 * s},0M${q(160, 8)}q${20 * s},${-14 * s} ${40 * s},0`, "#d6edf8", 8 * s)]; } } },
    { id: "dakilang-lawak", name: "Dakilang Lawak", role: "Malaking kapitbahay", build: "wide", skin: "#fffdf6", brown: "#c08a5c", mood: "smug", headSize: 0.86,
      hair: { style: "short", color: "#4a2c22" }, face: { beard: "#4a2c22", brows: "#4a2c22", browW: 20 },
      top: { style: "coat", color: "#a83a4b", accent: "#f0c46a" }, bottom: { style: "pants", color: "#4f2438" }, shoes: { style: "boots", color: "#3a2230" },
      custom: { hat: (m, { cut, ink }) => { const { x, y, s, q } = at(m, -0.7); return [
        cut.path(`M${q(-400, -30)}L${q(-430, -110)}L${q(-350, -170)}L${q(-330, -120)}L${q(-230, -200)}L${q(-90, -180)}L${q(20, -214)}L${q(160, -176)}L${q(260, -206)}L${q(330, -130)}L${q(420, -140)}L${q(390, -40)}L${q(300, -10)}L${q(250, 26)}L${q(190, -8)}Q${q(0, -30)} ${q(-190, -6)}L${q(-280, 22)}Z`, "#c79a4b"),
        ink.path(`M${q(-390, -70)}L${q(-230, -170)}L${q(-60, -120)}L${q(-150, -30)}L${q(-300, -10)}Z`, "#8fa84c"), ink.line(`M${q(70, -190)}Q${q(120, -140)} ${q(60, -100)}T${q(110, -36)}M${q(94, -80)}Q${q(200, -100)} ${q(300, -30)}`, "#4a9cc9", 14 * s),
        ...[[-250, -150, 74], [-62, -158, 72], [-160, -146, 100]].flatMap(([a, b, r]) => [cut.poly([[x + (a - r) * s, y + b * s], [x + a * s, y + (b - r * 1.5) * s], [x + (a + r) * s, y + b * s]], "#7a6473"), ink.poly([[x + (a - r * 0.36) * s, y + (b - r * 0.96) * s], [x + a * s, y + (b - r * 1.5) * s], [x + (a + r * 0.36) * s, y + (b - r * 0.96) * s], [x + a * s, y + (b - r * 0.78) * s]], "#fffaf0")]),
        ...[210, 262, 314].map((a, i) => cut.path(`M${q(a - 32, -140 + i * 14)}L${q(a, -201 + i * 14)}L${q(a + 32, -140 + i * 14)}Z`, "#4f7f45"))]; } } },
    { id: "tawid-dagat", name: "Tawid-Dagat", role: "Negosyanteng bansa", build: "tall", headSize: 0.84, skin: "#fffdf6", brown: "#7d4b32", mood: "suspicious",
      hair: { style: "buzz", color: "#241715" }, face: { mustache: "#241715", brows: "#241715" },
      top: { style: "vest", color: "#e8a92e", accent: "#7a3f1d", under: "#f7efdc" }, bottom: { style: "pants", color: "#5a6b3a" }, shoes: { color: "#6b3f2c" },
      extras: [{ style: "pouch", color: "#8a4f35", accent: "#f6c445" }],
      custom: { hat: (m, { cut, ink }) => { const { x, y, s, q } = at(m, -0.72), isle = (a, b, r, c) => [cut.oval(x + a * s, y + b * s, r * 1.25 * s, r * 0.72 * s, "#f7dc9a"), ink.oval(x + a * s, y + (b - 4) * s, r * s, r * 0.52 * s, c)]; return [
        cut.path(`M${q(-176, 26)}L${q(-196, -290)}Q${q(-100, -262)} ${q(0, -290)}T${q(196, -290)}L${q(176, 26)}Q${q(90, 0)} ${q(0, 16)}T${q(-176, 26)}Z`, "#3b7fb5"),
        ...isle(-96, -218, 58, "#6fae45"), ...isle(88, -150, 66, "#d98a4a"), ...isle(-70, -62, 54, "#8fae4f"),
        ink.line(`M${q(-26, -206)}L${q(-6, -198)}M${q(18, -188)}L${q(34, -180)}M${q(24, -112)}L${q(8, -102)}M${q(-12, -90)}L${q(-24, -82)}`, "#fffaf0", 9 * s),
        cut.path(`M${q(70, -40)}L${q(146, -40)}L${q(128, -10)}L${q(88, -10)}Z`, "#7a3f1d"), cut.path(`M${q(104, -96)}L${q(104, -46)}L${q(144, -46)}Z`, "#fffaf0")]; } } },
  ],
  places: [
    { id: "daungan", name: "Dagat at daungan", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#ffe1b3"), ink.box(0, 0, 1080, 420, 0, "#ffd39a"), cut.oval(700, 640, 130, 130, "#fff0c4"), ink.box(120, 380, 260, 44, 22, "#fff0dc"), ink.box(190, 350, 130, 60, 30, "#fff0dc"), ink.box(760, 300, 230, 40, 20, "#fff0dc"),
      cut.path("M-20,820Q90,620 210,700Q330,560 440,820Z", "#8fa9a0"), cut.path("M800,820Q880,700 960,740Q1030,680 1100,760V820Z", "#a3b8a8"),
      ink.box(0, 800, 1080, 620, 0, "#4fa9b8"), ink.box(0, 960, 1080, 460, 0, "#3b95a8"), ink.box(0, 1140, 1080, 280, 0, "#2f8096"),
      ink.path("M610,830H790L760,850H640ZM580,890H820L790,908H620Z", "#fbe3ae"), ink.line("M60,900q40,-24 80,0t80,0M420,1010q40,-24 80,0t80,0M820,1060q40,-24 80,0t80,0M160,1190q40,-24 80,0t80,0M620,1210q40,-24 80,0t80,0", "#a9dbe0", 11),
      cut.poly([[180, 1000], [420, 1000], [370, 1070], [230, 1070]], "#8a4f35"), cut.box(292, 780, 14, 222, 4, "#5b3a2e"), cut.poly([[310, 790], [310, 980], [420, 980]], "#f7efdc"), cut.poly([[288, 830], [288, 980], [204, 980]], "#ee8f2f"),
      cut.box(40, 1180, 70, 330, 16, "#6b4430"), cut.box(970, 1180, 70, 330, 16, "#6b4430"), ink.line("M38,1230H112M38,1254H112M968,1230H1042M968,1254H1042", "#e6cf9f", 12), ink.line("M108,1242Q540,1420 972,1242", "#e6cf9f", 14),
      cut.box(-20, 1370, 1120, 90, 6, "#b57c4a"), cut.box(-20, 1460, 1120, 110, 6, "#a86f40"), cut.box(-20, 1570, 1120, 140, 6, "#b57c4a"), cut.box(-20, 1710, 1120, 240, 6, "#a86f40"), ink.line("M300,1376V1456M720,1466V1564M200,1578V1704M860,1578V1704", "#80502c", 8)] },
    { id: "pulong", name: "Mesa ng pulong", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#e9d3b4"), ...[0, 2, 4, 6, 8].map((i) => ink.box(i * 120, 0, 120, 900, 0, "#e2c8a4")), ink.box(0, 890, 1080, 495, 0, "#a5694a"), ink.box(0, 876, 1080, 24, 0, "#7f4a33"),
      cut.box(270, 290, 540, 380, 14, "#7f4a33"), ink.box(294, 314, 492, 332, 6, "#7dbfcd"), cut.path("M340,480Q350,380 440,390Q500,350 540,430Q520,520 430,540Q360,550 340,480Z", "#8fae4f"), cut.path("M600,560Q610,510 670,520Q740,510 730,570Q700,620 640,606Z", "#e8a92e"), cut.oval(680, 410, 40, 28, "#d98a4a"), ink.line("M546,470L586,500M604,516L622,530M650,444L640,490", "#fffaf0", 9),
      ...[130, 950].flatMap((x) => [ink.line(`M${x},0V330`, "#5b3a2e", 8), cut.path(`M${x - 80},430Q${x - 70},320 ${x},320Q${x + 70},320 ${x + 80},430Z`, "#2b8c9e"), ink.oval(x, 436, 34, 20, "#fff0c4")]),
      ...[180, 450, 720].map((x, i) => cut.box(x, 790, 180, 290, 40, ["#28a3a8", "#a83a4b", "#e8a92e"][i])),
      cut.box(180, 1180, 60, 210, 8, "#5f3824"), cut.box(840, 1180, 60, 210, 8, "#5f3824"), cut.path("M90,1100H990L960,1200Q540,1240 120,1200Z", "#74452c"), cut.box(50, 1040, 980, 70, 34, "#8a5535"),
      cut.path("M400,1072L430,1026H660L690,1072Z", "#f7ead0"), ink.line("M460,1056Q540,1026 630,1050", "#d8483f", 8), cut.box(250, 1000, 44, 62, 10, "#fffaf0"), cut.box(790, 1000, 44, 62, 10, "#fffaf0"),
      ink.box(0, 1380, 1080, 540, 0, "#c79a6b"), ink.path("M120,1500H960L1060,1920H20Z", "#2b8c9e"), ink.path("M170,1540H910L980,1880H100Z", "#3aa0b0")] },
  ],
  props: [
    { id: "bangka", name: "Bangka", size: 0.6, grip: [300, 500], draw: ({ cut, ink }) => [cut.box(288, 50, 24, 370, 8, "#5b3a2e"), cut.path("M320,70Q500,190 480,370H320Z", "#f7efdc"), cut.path("M280,120Q150,230 150,370H280Z", "#ee8f2f"), ink.line("M340,250H460M340,310H474", "#e0cfa8", 10), cut.path("M50,400H550Q520,540 430,550H170Q80,540 50,400Z", "#8a4f35"), ink.line("M84,450H516", "#f6c445", 16)] },
    { id: "mapa", name: "Imbentong mapa", size: 0.62, grip: [300, 480], draw: ({ cut, ink }) => [cut.path("M60,110L220,70L380,110L540,70V470L380,510L220,470L60,510Z", "#f3dfb2"), ink.path("M220,70L380,110V510L220,470Z", "#e6cd96"), cut.path("M110,200Q160,140 230,180Q260,250 200,290Q120,290 110,200Z", "#8fae4f"), cut.path("M370,330Q430,280 490,330Q500,410 430,430Q370,420 370,330Z", "#d98a4a"), ink.oval(410, 180, 30, 22, "#28a3a8"), ink.line("M236,280L262,300M286,318L312,336M334,350L352,360", "#d8483f", 13), ink.line("M412,340L448,380M448,340L412,380", "#d8483f", 15)] },
    { id: "sako-pampalasa", name: "Sako ng pampalasa", size: 0.62, grip: [300, 500], draw: ({ cut, ink }) => [cut.path("M120,230Q60,420 110,530Q300,570 490,530Q540,420 480,230Z", "#c9a06a"), cut.oval(300, 225, 190, 64, "#a87f4b"), cut.path("M140,220Q210,70 300,90Q400,70 460,220Q300,280 140,220Z", "#d8612f"), ink.oval(250, 160, 12, 10, "#f2a541"), ink.oval(330, 140, 12, 10, "#f2a541"), ink.oval(370, 190, 12, 10, "#f2a541"), ink.oval(290, 200, 12, 10, "#a83a1f"), cut.path("M300,480Q220,410 300,320Q380,410 300,480Z", "#8fae4f"), ink.line("M300,350V500", "#4f7f45", 10), ink.line("M130,300Q120,400 140,490M470,300Q482,400 460,490", "#a87f4b", 9)] },
  ],
};
