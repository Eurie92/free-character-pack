// Utak o Tsamba?: brain and chance puzzles in a small lab. Every answer is worked out. No betting.
export default {
  slug: "utak-tsamba", name: "Utak o Tsamba?", line: "Isang tanong na parang madali. Isang sagot na ayaw mong paniwalaan.",
  color: "#7455b8",
  cast: [
    { id: "prop-dali", name: "Prop. Dali", role: "Scientist na atat", build: "tall", skin: "#fffdf6", brown: "#a8683f", mood: "angry",
      hair: { style: "afro", color: "#e9e2ee" }, face: { glasses: "#7455b8", lips: "#a33a4a", brows: "#8b8298" },
      top: { style: "coat", color: "#9ed8cf", accent: "#7455b8" }, bottom: { style: "pants", color: "#4b3a78" }, shoes: { color: "#d8483f" },
      custom: { front: (m, { cut, ink }) => { const x = m.cx, y = m.T(0.52); return [ink.line(`M${x - 62},${m.T(0)}L${x},${y - 80}L${x + 62},${m.T(0)}`, "#d8483f", 13), cut.box(x - 16, y - 104, 32, 36, 8, "#c98a1f"), cut.oval(x, y, 82, 82, "#f6c445"), ink.oval(x, y, 62, 62, "#fffaf0"), ink.path(`M${x},${y}V${y - 62}A62,62 0 0 1 ${x + 54},${y + 30}Z`, "#f0a5a0"), ink.line(`M${x},${y}V${y - 46}M${x},${y}L${x + 32},${y + 18}`, "#2a1b26", 11)]; } } },
    { id: "teka-teka", name: "Teka-Teka", role: "Volunteer na sobrang mag-isip", build: "adult", skin: "#fffdf6", brown: "#c98d5e", mood: "suspicious",
      hair: { style: "buzz", color: "#33211d" }, face: { eyes: "big", brows: "#33211d", browW: 16 },
      top: { style: "hoodie", color: "#ee8f2f", accent: "#fff3cf" }, bottom: { style: "shorts", color: "#345a86" }, shoes: { style: "tsinelas", color: "#d8483f" },
      custom: {
        hat: (m, { ink }) => [ink.line(`M${m.P(-0.02, -1.0)}L${m.P(0, -1.2)}Q${m.P(0, -1.38)} ${m.P(0.26, -1.52)}Q${m.P(0.6, -1.76)} ${m.P(0.34, -2.04)}Q${m.P(0, -2.26)} ${m.P(-0.36, -2.02)}Q${m.P(-0.5, -1.9)} ${m.P(-0.46, -1.74)}`, "#33211d", 40 * m.s), ink.line(`M${m.P(0.3, -1.58)}Q${m.P(0.5, -1.78)} ${m.P(0.28, -1.99)}`, "#6b4a3f", 8 * m.s)],
        front: (m, { cut, ink }) => [cut.box(m.cx - 104, m.T(0.4), 78, 66, 10, "#fffaf0"), ink.box(m.cx - 104, m.T(0.4), 78, 20, 8, "#7455b8")] } },
    { id: "sabi-ko-na", name: "Sabi-Ko-Na", role: "Pusang laging tama", kind: "animal", build: "kid", skin: "#3c3454", mood: "smug", headSize: 1.1,
      animal: { ears: "point", inner: "#8d6fc7", snout: "muzzle", snoutColor: "#e6dff0", tail: "bushy", belly: "#e6dff0", noseColor: "#d8483f" }, face: { eyes: "big", brows: "#a99bc9", cheeks: "#d8486a" }, shoes: { style: "none" }, gloves: "#e6dff0",
      extras: [{ style: "bow", color: "#d8483f", accent: "#f6c445" }],
      custom: { hat: (m, { ink }) => { if (m.back) return []; const [x, y] = m.P(0.46, -0.11), r = 52 * m.s; return [ink.line(`M${x - r},${y}a${r},${r} 0 1 0 ${2 * r},0a${r},${r} 0 1 0 ${-2 * r},0`, "#f6c445", 14 * m.s), ink.line(`M${x + r * 0.8},${y + r * 0.6}Q${x + r * 1.7},${y + r * 2} ${x + r * 0.9},${y + r * 3.4}`, "#f6c445", 7 * m.s)]; } } },
  ],
  places: [
    { id: "lab", name: "Lab", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#cfe3ea"), ink.line("M0,260H1080M0,500H1080M0,740H1080M0,980H1080M180,0V1340M420,0V1340M660,0V1340M900,0V1340", "#bfd6df", 6),
      cut.box(330, 270, 560, 400, 16, "#a8733c"), cut.box(356, 296, 508, 348, 8, "#2f6a5f"), ink.line("M420,560V380M420,560H620M440,540Q500,400 600,390", "#d9efe2", 9), ink.oval(720, 400, 38, 38, "#f6c445"), ink.oval(810, 400, 38, 38, "#f08f6a"), ink.line("M720,450V520M810,450V520M690,560H840", "#d9efe2", 9),
      cut.box(40, 430, 220, 24, 8, "#8b6f4e"), cut.path("M75,430L105,370V320H145V370L175,430Z", "#f3a6b8"), cut.box(195, 330, 40, 100, 18, "#7455b8"), cut.box(40, 700, 220, 24, 8, "#8b6f4e"), cut.box(82, 590, 60, 110, 12, "#f6c445"), cut.box(170, 620, 70, 80, 8, "#ee8f2f"),
      cut.box(930, 300, 110, 560, 14, "#8aa6b8"), ink.oval(985, 380, 30, 30, "#f6c445"), ink.oval(985, 470, 30, 30, "#d8483f"), ink.oval(985, 560, 30, 30, "#6fae45"), ink.line("M950,650H1020M950,690H1020M950,730H1020", "#5f7d91", 10),
      cut.box(60, 1030, 960, 44, 12, "#f3ead8"), cut.box(100, 1074, 880, 280, 6, "#8d76c4"), ink.box(140, 1120, 230, 190, 10, "#7a62b3"), ink.box(425, 1120, 230, 190, 10, "#7a62b3"), ink.box(710, 1120, 230, 190, 10, "#7a62b3"),
      cut.path("M150,1030L195,930V860H245V930L290,1030Z", "#8fd3cf"), ink.oval(215, 985, 12, 12, "#e5f7f5"), ink.oval(240, 955, 8, 8, "#e5f7f5"), cut.box(790, 890, 50, 140, 20, "#f08f6a"), cut.box(860, 920, 50, 110, 20, "#f6c445"),
      ink.box(0, 1350, 1080, 570, 0, "#a9b9c6"), ink.line("M0,1500H1080M0,1700H1080M270,1350L160,1920M540,1350V1920M810,1350L920,1920", "#97a9b8", 8)] },
    { id: "waiting-room", name: "Waiting room", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#f6d6b4"), ink.box(0, 900, 1080, 480, 0, "#e5b186"), ink.box(0, 886, 1080, 22, 0, "#c98d5e"),
      cut.box(90, 300, 330, 420, 12, "#fff3df"), ink.box(114, 324, 134, 372, 4, "#a9d9e0"), ink.box(262, 324, 134, 372, 4, "#a9d9e0"), ink.path("M114,696V600Q190,540 248,610V696ZM262,696V620Q330,560 396,590V696Z", "#7fb56a"), cut.box(70, 712, 370, 26, 8, "#c98d5e"),
      cut.oval(700, 440, 110, 110, "#7455b8"), ink.oval(700, 440, 90, 90, "#fffaf0"), ink.line("M700,440V372M700,440L748,470", "#2a1b26", 13), cut.box(890, 330, 130, 170, 8, "#4f9a8f"), ink.oval(955, 400, 34, 34, "#f6c445"), ink.line("M915,465H995", "#fffaf0", 10),
      ...[0, 1, 2].flatMap((i) => { const x = 250 + i * 210; return [cut.box(x + 24, 1240, 18, 140, 4, "#5f6b7a"), cut.box(x + 148, 1240, 18, 140, 4, "#5f6b7a"), cut.box(x + 6, 990, 178, 190, 26, ["#ee8f2f", "#7455b8", "#4f9a8f"][i]), cut.box(x, 1190, 190, 60, 20, ["#d97c1f", "#6247a3", "#41877d"][i])]; }),
      ...[[-90, -190], [-30, -270], [50, -260], [90, -170]].map(([x, y]) => cut.path(`M135,1240Q${135 + x * 1.5},${1225 + y * 0.5} ${135 + x},${1225 + y}Q${150 + x * 0.1},${1225 + y * 0.6} 145,1240Z`, "#5fae58")), cut.path("M70,1220H200L180,1390H90Z", "#d8483f"),
      cut.box(910, 1130, 130, 260, 12, "#f3f1ea"), cut.box(925, 960, 100, 175, 30, "#9ed0ea"), ink.box(935, 1170, 80, 50, 8, "#8aa6b8"), ink.oval(955, 1190, 8, 8, "#d8483f"), ink.oval(995, 1190, 8, 8, "#345a86"),
      ink.box(0, 1380, 1080, 540, 0, "#b98a68"), ink.oval(540, 1640, 400, 110, "#d3a886"), ink.oval(540, 1640, 330, 84, "#c4956f")] },
  ],
  props: [
    { id: "barya", name: "Barya", size: 0.36, grip: [300, 540], draw: ({ cut, ink }) => [cut.oval(300, 300, 245, 245, "#e8b23a"), ink.oval(300, 300, 200, 200, "#f6cf66"), cut.path("M300,440Q170,330 300,150Q430,330 300,440Z", "#c98a1f"), ink.line("M300,200V480M300,300L258,262M300,300L342,262M300,370L254,330M300,370L346,330", "#8f5e12", 12)] },
    { id: "kahon", name: "Kahon", size: 0.6, grip: [300, 480], draw: ({ cut, ink }) => [cut.box(90, 250, 420, 310, 14, "#c98d50"), ink.box(262, 250, 76, 310, 0, "#7455b8"), ink.box(110, 262, 380, 26, 8, "#5b3a22"), cut.path("M50,170L530,90L552,185L66,262Z", "#dba566"), ink.path("M262,135L338,122L358,216L280,229Z", "#8d6fc7"), ink.line("M130,330H200M130,370H170", "#a56d38", 12)] },
    { id: "pindutan", name: "Malaking pindutan", size: 0.55, grip: [300, 500], draw: ({ cut, ink }) => [cut.path("M60,420L110,330H490L540,420V520Q300,580 60,520Z", "#5f6b7a"), cut.oval(300, 370, 185, 66, "#3f4a57"), cut.path("M140,340V230Q140,110 300,110Q460,110 460,230V340Q300,420 140,340Z", "#d8483f"), ink.path("M185,220Q200,150 300,145Q230,175 215,250Z", "#f39a90"), ...[110, 300, 490].map((x) => ink.oval(x, 485 + (x === 300 ? 22 : 0), 13, 13, "#f6c445"))] },
  ],
};
