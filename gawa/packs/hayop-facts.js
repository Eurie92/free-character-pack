// Hayop Facts: weird but true animal facts, acted out by three neighbours on a farm.
export default {
  slug: "hayop-facts",
  name: "Hayop Facts",
  line: "Kakaibang totoo tungkol sa hayop, sila mismo ang nagpapaliwanag.",
  color: "#6b9b4b",
  cast: [
    {
      id: "kalabaw-na-kabado", name: "Kabado", role: "Kalabaw na laging ninenerbyos", kind: "animal", build: "wide", skin: "#66707f", mood: "panic",
      hands: "hoof", hoof: "#33303c", shoes: { style: "none" },
      animal: { ears: "side", horns: "carabao", snout: "wide", tail: "tuft", belly: "#8a93a0", inner: "#d9a5a0", hornColor: "#e8d9bd", snoutColor: "#a3a9b3" },
      face: { eyes: "big", cheeks: false },
      custom: {
        // A cool leaf on a hot head.
        hat: (m, { cut, ink }) => [
          cut.path(`M${m.P(-0.95, -0.62)}Q${m.P(-0.5, -1.3)} ${m.P(0.3, -1.16)}Q${m.P(0.86, -1.04)} ${m.P(1.02, -0.5)}Q${m.P(0.5, -0.5)} ${m.P(0.1, -0.62)}Q${m.P(-0.4, -0.72)} ${m.P(-0.95, -0.62)}Z`, "#5c9a45"),
          ink.line(`M${m.P(-0.9, -0.64)}Q${m.P(0, -1.0)} ${m.P(0.98, -0.54)}M${m.P(-0.2, -0.86)}L${m.P(-0.3, -1.08)}M${m.P(0.25, -0.84)}L${m.P(0.36, -1.06)}`, "#c9d98a", 11),
        ],
        front: (m, { cut, ink }) => [
          cut.path(`M${m.cx},${m.T(0.3)}l-60,130l66,-24l54,30l-24,-140Z`, "#d8483f"),
          cut.path(`M${m.cx - 150},${m.T(0.06)}Q${m.cx},${m.T(0.42)} ${m.cx + 150},${m.T(0.06)}l12,44Q${m.cx},${m.T(0.62)} ${m.cx - 162},${m.T(0.06) + 44}Z`, "#d8483f"),
          ...[[-96, 0.2], [-30, 0.31], [40, 0.31], [104, 0.19]].map(([x, t]) => ink.oval(m.cx + x, m.T(t) + 18, 11, 11, "#fff3cf")),
          ink.path(`M${m.cx - 130},${m.T(0.86)}q40,-40 84,-4q30,40 -20,54q-50,10 -64,-50Z`, "#8a5a38"),
        ],
      },
    },
    {
      id: "inahing-bossy", name: "Boss Inahin", role: "Inahing manok na utos nang utos", kind: "animal", build: "adult", skin: "#c4552f", mood: "angry",
      shoes: { style: "claws", color: "#f2b84b" }, gloves: "#a8431f",
      animal: { snout: "beak", tail: "feathers", belly: "#e8955f", snoutColor: "#f6c445", tailColor: "#7d2f1d" }, face: { lashes: true, cheeks: "#d8483f" },
      custom: {
        headBack: (m, { cut }) => [[-0.42, -1.08, 50], [0, -1.22, 62], [0.42, -1.08, 50]].map(([u, v, r]) => cut.oval(...m.P(u, v), r * m.s, r * 1.25 * m.s, "#d8293a")),
        front: (m, { cut, ink }) => [
          ink.line(`M${m.cx - 74},${m.T(0.02)}L${m.cx},${m.T(0.34)}L${m.cx + 74},${m.T(0.02)}`, "#24596b", 14),
          cut.box(m.cx + 10, m.T(0.42) - 46, 86, 38, 8, "#4fb0c6"), cut.oval(m.cx + 4, m.T(0.42), 50, 46, "#4fb0c6"), ink.oval(m.cx + 4, m.T(0.42), 21, 19, "#24596b"),
          ...[[-70, 0.7], [0, 0.78], [70, 0.7], [-36, 0.92], [36, 0.92]].map(([x, t]) => ink.line(`M${m.cx + x - 24},${m.T(t)}q24,30 48,0`, "#c4552f", 10)),
        ],
      },
    },
    {
      id: "tukong-tsismoso", name: "Tuko", role: "Tukong tsismoso", kind: "animal", build: "tall", skin: "#7fb2b0", mood: "smug", shoes: { style: "none" },
      animal: { tail: "thick", belly: "#d7e6d2" }, face: { eyes: "big", cheeks: false, eyeGap: 84 },
      custom: {
        // Wide flat jaw and bulging eyes, so it reads as a gecko and not a bear.
        headBack: (m, { cut }) => [cut.oval(...m.P(0, -0.36), 104 * m.s, 120 * m.s, "#7fb2b0"), cut.oval(...m.P(0, 0.42), 196 * m.s, 104 * m.s, "#7fb2b0"), ...[-1, 1].map((k) => cut.oval(...m.P(k * 0.78, -0.2), 88 * m.s, 92 * m.s, "#7fb2b0"))],
        head: (m, { cut, ink }) => [ink.oval(...m.P(0, 0.62), 168 * m.s, 58 * m.s, "#d7e6d2"), ...[-1, 1].map((k) => cut.oval(...m.P(k * 0.56, -0.12), 72 * m.s, 74 * m.s, "#f6c445"))],
        hat: (m, { ink }) => [[-0.3, -0.98, 15], [0.3, -0.98, 15], [0, -0.82, 18], [0, -1.12, 12], [-1.12, 0.36, 15], [1.12, 0.36, 15]].map(([u, v, r]) => ink.oval(...m.P(u, v), r, r, "#e8602c")),
        front: (m, { ink, cut }) => [
          ...[[-92, 0.14], [88, 0.2], [-100, 0.44], [102, 0.52], [-98, 0.76], [100, 0.84]].map(([x, t]) => ink.oval(m.cx + x, m.T(t), 18, 18, "#e8602c")),
          cut.box(m.cx - 54, m.T(0.3), 108, 168, 20, "#5b2d63"), ink.box(m.cx - 42, m.T(0.3) + 14, 84, 128, 10, "#f6d3e4"),
          ink.path(`M${m.cx - 26},${m.T(0.3) + 40}h52v38h-26l-18,20v-20h-8Z`, "#d8483f"),
        ],
      },
    },
  ],
  places: [
    {
      id: "palayan", name: "Palayan",
      draw: ({ cut, ink }) => [
        ink.box(0, 0, 1080, 1920, 0, "#bfe6ea"), cut.oval(700, 380, 80, 80, "#f9d667"), ink.oval(260, 380, 160, 44, "#f0faf6"), ink.oval(340, 350, 100, 50, "#f0faf6"),
        cut.path("M-20,900L240,560L430,800L620,600L860,860L1100,680V1100H-20Z", "#86b7a4"), cut.path("M-20,960Q260,820 540,930T1100,900V1200H-20Z", "#6fa35d"),
        cut.box(150, 790, 190, 150, 4, "#c99561"), cut.poly([[110, 810], [245, 690], [380, 810]], "#8a5a38"), ink.box(222, 850, 50, 90, 4, "#5b3a2e"),
        cut.path("M880,980Q900,760 872,560l30,-6Q930,760 916,980Z", "#8a5a38"),
        ...[[-150, 20], [-120, -60], [120, -70], [150, 20], [10, 90]].map(([x, y]) => cut.path(`M886,560Q${886 + x * 0.6},${480 + y} ${886 + x},${570 + y}Q${886 + x * 0.5},${540 + y} 886,560Z`, "#4f8a45")),
        ink.box(0, 1000, 1080, 380, 0, "#a5cf6b"),
        ink.path("M0,1080Q540,1030 1080,1090V1112Q540,1056 0,1104Z", "#8a6a3f"), ink.path("M0,1210Q540,1150 1080,1220V1250Q540,1180 0,1240Z", "#8a6a3f"),
        ...Array.from({ length: 12 }, (_, i) => ink.line(`M${40 + i * 92},1170l-14,-44m14,44v-56m0,56l14,-44`, "#5c9a3f", 9)),
        ...Array.from({ length: 10 }, (_, i) => ink.line(`M${30 + i * 114},1350l-20,-60m20,60v-76m0,76l20,-60`, "#4f8a35", 12)),
        cut.path("M-20,1370Q540,1330 1100,1370V1940H-20Z", "#b98a56"), ...[[160, 1500], [840, 1560], [420, 1700], [960, 1760]].map(([x, y]) => ink.oval(x, y, 60, 14, "#a37543")),
      ],
    },
    {
      id: "sapa", name: "Sapa",
      draw: ({ cut, ink }) => [
        ink.box(0, 0, 1080, 1920, 0, "#cdeadb"), cut.path("M-20,860Q120,560 330,760Q520,480 720,740Q900,540 1100,800V1300H-20Z", "#8fc28a"), cut.path("M-20,1000Q260,860 560,980T1100,960V1400H-20Z", "#6fa35d"),
        ...[90, 180, 260].map((x, i) => cut.box(x, 240 - i * 30, 40, 860, 14, ["#7ba85a", "#8fb866", "#6f9c50"][i])),
        ...[380, 560, 740, 920].map((y) => ink.line(`M92,${y}h36M182,${y - 30}h36M262,${y + 24}h36`, "#4f7a3b", 9)),
        ...[[150, 330, 1], [230, 300, -1], [300, 380, 1]].flatMap(([x, y, k]) => [cut.path(`M${x},${y}q${k * 90},-60 ${k * 160},10q${-k * 80},30 ${-k * 160},-10Z`, "#5c9a55"), cut.path(`M${x},${y + 60}q${k * 80},20 ${k * 120},100q${-k * 90},-10 ${-k * 120},-100Z`, "#75b264")]),
        ink.path("M700,980Q620,1100 760,1180Q960,1270 700,1390L300,1390Q560,1250 470,1160Q440,1060 640,980Z", "#6fc0d2"),
        ink.line("M600,1060q50,14 90,0M580,1160q70,18 130,0M560,1310q80,20 150,0", "#c8ecf2", 10),
        cut.oval(860, 1230, 110, 66, "#9a9a92"), cut.oval(960, 1290, 90, 60, "#b3b1a6"), cut.oval(380, 1240, 70, 42, "#a8a69b"),
        cut.path("M-20,1370Q300,1320 560,1380T1100,1360V1940H-20Z", "#c9a06a"),
        ...[[120, 1480], [900, 1500], [520, 1640], [240, 1760], [820, 1740]].map(([x, y], i) => cut.oval(x, y, 40 + (i % 3) * 10, 20, "#b3b1a6")),
        ...[60, 1010].map((x) => ink.line(`M${x},1390l-30,-90m30,90v-120m0,120l30,-90`, "#4f8a35", 16)),
      ],
    },
  ],
  props: [
    {
      id: "feeding-bowl", name: "Mangkok ng pagkain", size: 0.55, grip: [300, 500],
      draw: ({ cut, ink }) => [
        cut.path("M120,300Q160,150 300,130Q440,150 480,300Z", "#f2c14e"), ...[[220, 230], [290, 180], [360, 230], [300, 250], [400, 262], [180, 262]].map(([x, y]) => ink.oval(x, y, 17, 11, "#c98a2b")),
        cut.path("M70,290H530Q510,520 300,530Q90,520 70,290Z", "#3f8fb5"), ink.path("M88,370H512L500,415H100Z", "#fff3cf"), cut.box(50, 270, 500, 44, 22, "#5fa9cc"),
      ],
    },
    {
      id: "nest", name: "Pugad", size: 0.6, grip: [300, 500],
      draw: ({ cut, ink }) => [
        ...[[200, 230, "#fbeed8"], [300, 200, "#f3dcc0"], [400, 230, "#fbeed8"]].map(([x, y, c]) => cut.oval(x, y, 70, 92, c)),
        cut.path("M50,270Q300,350 550,270Q540,520 300,530Q60,520 50,270Z", "#b98548"), ink.line("M80,330Q300,410 520,330M100,400Q300,480 500,400M150,460Q300,510 450,460", "#8a5a2e", 13),
        ink.line("M60,280L36,230M120,300L90,240M540,280L566,236M470,310L520,250M300,330L340,280", "#d9ab6a", 13),
      ],
    },
    {
      id: "banana-leaf", name: "Dahon ng saging", size: 0.75, grip: [300, 540],
      draw: ({ cut, ink }) => [
        cut.box(286, 420, 28, 140, 12, "#a5b860"), cut.path("M300,30Q470,110 460,280L410,300L450,335Q430,450 300,480Q170,450 150,330L200,300L142,270Q140,110 300,30Z", "#5c9a45"),
        ink.line("M300,60V480", "#c9d98a", 16), ink.line("M300,160L400,110M300,240L420,200M300,400L400,370M300,160L200,110M300,240L185,200M300,400L200,370", "#7cb85f", 9),
      ],
    },
  ],
};
