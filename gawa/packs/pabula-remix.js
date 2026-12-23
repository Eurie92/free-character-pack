// Pabula Remix: old Filipino animal tales moved to the present day. Fiction.
const rad = (d) => (d * Math.PI) / 180;
// One long leaf with a midrib, from its stem point. 90 degrees points down.
const leaf = ({ cut, ink, dark }, x, y, len, deg, w, c, bend = 0) => {
  const a = Math.cos(rad(deg)), b = Math.sin(rad(deg)), X = x + a * len, Y = y + b * len, mx = x + a * len * 0.5, my = y + b * len * 0.5 - bend;
  return [cut.path(`M${x},${y}Q${mx - b * w},${my + a * w} ${X},${Y}Q${mx + b * w},${my - a * w} ${x},${y}Z`, c), ink.line(`M${x},${y}Q${mx},${my} ${x + a * len * 0.93},${y + b * len * 0.93}`, dark(c, 0.22), 7)];
};
const plant = (t, x, y, h, k = 1, c = "#5fa648", fruit = false) => [
  ...[[-168, 0.8], [-12, 0.8], [-128, 1], [-52, 1], [-92, 0.95]].flatMap(([d, l], i) => leaf(t, x, y - h, 330 * k * l, d, 74 * k, i % 2 ? c : t.dark(c, 0.14), 70 * k)),
  t.cut.poly([[x - 34 * k, y], [x - 22 * k, y - h - 10], [x + 22 * k, y - h - 10], [x + 34 * k, y]], "#a9b065"), t.ink.line(`M${x - 8 * k},${y - 20}L${x - 5 * k},${y - h + 30}`, "#8a914c", 9 * k),
  ...(fruit ? [0, 1, 2].flatMap((r) => [-1, 0, 1].map((u) => t.cut.oval(x + (62 + u * 26) * k, y - h + (60 + r * 46) * k, 15 * k, 32 * k, "#f6c445"))) : []),
];
export default {
  slug: "pabula-remix", name: "Pabula Remix", line: "Lumang pabula. Bagong gulo. Ibang ending.", color: "#5fa648",
  cast: [
    { id: "pag", name: "Pag", role: "Pagong na may tagpi", kind: "animal", build: "kid", headSize: 1.04, skin: "#7cc0a4", mood: "neutral", face: { eyes: "big", brows: "#3b6b5a" },
      animal: { belly: "#f1dfa6" }, shoes: { style: "none" },
      custom: {
        back: (m, { cut, ink }) => { const x = 500, y = 1010; return [cut.oval(x, y, 262, 246, "#6f4430"), cut.oval(x, y - 6, 226, 212, "#a8683e"),
          ink.line(`M${x - 90},${y - 190}L${x - 60},${y - 70}L${x + 60},${y - 70}L${x + 90},${y - 190}M${x - 60},${y - 70}L${x - 110},${y + 40}L${x - 218},${y + 20}M${x + 60},${y - 70}L${x + 110},${y + 40}L${x + 218},${y + 20}M${x - 110},${y + 40}L${x - 50},${y + 140}H${x + 50}L${x + 110},${y + 40}M${x - 50},${y + 140}L${x - 80},${y + 196}M${x + 50},${y + 140}L${x + 80},${y + 196}`, "#6f4430", 13),
          cut.poly([[636, 850], [742, 876], [716, 990], [612, 962]], "#d8483f"), ink.line("M650,870l-8,28M688,878l-8,28M724,892l-24,-6M716,928l-24,-6M700,972l6,-26M662,962l6,-26M628,940l24,6M636,902l24,6", "#fff3cf", 9),
          cut.poly([[262, 1040], [362, 1022], [380, 1112], [286, 1138]], "#f6c445"), ink.line("M282,1050l6,24M320,1042l6,24M366,1050l-22,4M370,1086l-22,4M340,1116l-6,-22M302,1126l-6,-22M280,1090l22,-4", "#8a4f35", 9)]; },
        front: (m, { ink }) => [ink.line(`M452,${m.T(0.45)}H548M440,${m.T(0.66)}H560M456,${m.T(0.86)}H544`, "#cdb673", 8)],
        hat: (m, { ink }) => [[-0.34, -0.72, 24], [0.12, -0.84, 30], [0.46, -0.64, 18]].map(([u, v, r]) => ink.oval(...m.P(u, v), r * m.s, r * 0.76 * m.s, "#559a80")),
      } },
    { id: "goyo", name: "Goyo", role: "Unggoy na may kapang dahon", kind: "animal", build: "tall", skin: "#8a5230", mood: "smug", face: { skin: "#e8bd8c", mouthY: 112 }, shoes: { style: "none" },
      animal: { ears: "round", inner: "#e8bd8c", snout: "none", belly: "#d9a873" },
      custom: {
        back: (m, t) => [t.ink.line("M440,900Q190,1010 150,800Q140,660 240,680Q310,710 262,776", "#74421f", 30), ...[[142, 470], [38, 470], [122, 560], [58, 560], [90, 590]].flatMap(([d, l], i) => leaf(t, 500 + (d < 90 ? 50 : d > 90 ? -50 : 0), 500, l, d, 98, i < 2 ? "#3f8744" : i < 4 ? "#5fa648" : "#4b9446"))],
        // Hidden behind the head from the front; covers the face in the back pose.
        headBack: (m, { ink }) => [ink.oval(...m.P(0, 0), 148 * m.s, 174 * m.s, "#8a5230")],
        front: (m, t) => [[172, 130], [8, 130], [146, 140], [34, 140], [112, 128], [68, 128]].flatMap(([d, l]) => leaf(t, 500, m.T(0.02), l, d, 44, "#a5cb4e")),
        head: (m, { cut, ink }) => { const p = (u, v) => m.P(u, v).join(","); return [cut.oval(...m.P(0, 0), 150 * m.s, 176 * m.s, "#8a5230"), cut.path(`M${p(0, -0.34)}C${p(0.3, -0.78)} ${p(0.92, -0.6)} ${p(0.8, 0.04)}C${p(1.02, 0.5)} ${p(0.62, 0.96)} ${p(0, 0.95)}C${p(-0.62, 0.96)} ${p(-1.02, 0.5)} ${p(-0.8, 0.04)}C${p(-0.92, -0.6)} ${p(-0.3, -0.78)} ${p(0, -0.34)}Z`, "#e8bd8c"), ink.oval(...m.P(-0.06, 0.32), 9 * m.s, 7 * m.s, "#74421f"), ink.oval(...m.P(0.14, 0.32), 9 * m.s, 7 * m.s, "#74421f")]; },
        hat: (m, { cut }) => { const p = (u, v) => m.P(u, v).join(","); return [cut.path(`M${p(-0.26, -0.86)}Q${p(-0.4, -1.3)} ${p(-0.1, -1.2)}Q${p(-0.02, -1.5)} ${p(0.12, -1.2)}Q${p(0.44, -1.28)} ${p(0.26, -0.86)}Z`, "#74421f")]; },
      } },
    { id: "kala", name: "Kala", role: "Kalabaw na hukom", kind: "animal", build: "wide", skin: "#706c80", mood: "suspicious", hands: "hoof", hoof: "#3c3648", shoes: { style: "none" }, face: { mouthY: 120 },
      animal: { ears: "side", inner: "#c99aa0", horns: "carabao", hornColor: "#cfc3ad", snout: "wide", snoutColor: "#a39db0", tail: "tuft" },
      custom: {
        front: (m, { cut, ink }) => [cut.poly([[356, m.T(0.04)], [450, m.T(0)], [m.cx + m.half(m.T(0.86)) - 4, m.T(0.72)], [m.cx + m.half(m.T(0.96)) - 8, m.T(0.94)]], "#b23a48"), ...[0, 1, 2, 3, 4].map((i) => ink.poly([[412 + i * 58, m.T(0.08 + i * 0.158) - 24], [440 + i * 58, m.T(0.08 + i * 0.158) + 8], [418 + i * 58, m.T(0.08 + i * 0.158) + 38], [390 + i * 58, m.T(0.08 + i * 0.158) + 6]], i % 2 ? "#f6c445" : "#fff3cf"))],
        hat: (m, { cut, ink }) => { const p = (u, v) => m.P(u, v).join(","); return [cut.path(`M${p(-1.08, -0.2)}C${p(-1.1, -1.2)} ${p(-0.5, -1.36)} ${p(0, -1.3)}C${p(0.5, -1.36)} ${p(1.1, -1.2)} ${p(1.08, -0.2)}Q${p(0.8, -0.62)} ${p(0, -0.58)}Q${p(-0.8, -0.62)} ${p(-1.08, -0.2)}Z`, "#ecd898"), ink.line(`M${p(0, -1.24)}L${p(0, -0.66)}M${p(-0.36, -1.18)}Q${p(-0.5, -0.9)} ${p(-0.46, -0.68)}M${p(0.36, -1.18)}Q${p(0.5, -0.9)} ${p(0.46, -0.68)}`, "#c4a85c", 8), ...[-1, 1].flatMap((k) => [-0.12, 0.24, 0.6].flatMap((v) => [cut.oval(...m.P(k * 1.06, v), 50 * m.s, 36 * m.s, "#ecd898"), ink.oval(...m.P(k * 1.06, v), 20 * m.s, 13 * m.s, "#c4a85c")]))]; },
      } },
  ],
  places: [
    { id: "river-bank", name: "Tabing-ilog", draw: (t) => { const { cut, ink } = t; return [ink.box(0, 0, 1080, 1920, 0, "#bfe6e4"), cut.oval(830, 330, 96, 96, "#ffe08a"),
      cut.path("M-20,840Q180,520 420,760Q640,470 860,720Q980,640 1100,740V1100H-20Z", "#8fc7a8"), cut.path("M-20,900Q260,760 520,880Q800,780 1100,890V1100H-20Z", "#6bad7c"),
      cut.poly([[150, 900], [150, 800], [330, 800], [330, 900]], "#c98f55"), cut.poly([[110, 810], [240, 690], [370, 810]], "#9a6a3c"), ink.box(214, 832, 52, 68, 4, "#6b4329"), ink.line("M160,900V950M320,900V950", "#8a5a35", 14),
      ink.box(0, 940, 1080, 460, 0, "#4fa3b8"), ink.line("M80,1010h150M420,1000h220M800,1040h160M180,1110h210M600,1130h180M40,1210h140M420,1230h240M850,1200h150", "#8fd0d8", 13),
      cut.path("M610,1070h330l-30,46h-270Z", "#c79a52"), ink.line("M650,1070v46M710,1070v46M770,1070v46M830,1070v46M890,1070v46", "#8a6a35", 7), ink.line("M890,1076V860", "#8a6a35", 13),
      cut.path("M-20,1360Q220,1270 480,1340Q780,1400 1100,1300V1940H-20Z", "#d9b06a"), cut.path("M-20,1500Q300,1430 620,1500Q880,1550 1100,1470V1940H-20Z", "#c7994f"),
      cut.path("M40,1400q0,-90 90,-90t100,90Z", "#9b96a6"), cut.path("M190,1410q10,-56 66,-56t60,56Z", "#837e92"),
      ...[[940, 1380, 420, -96], [985, 1390, 480, -84], [1030, 1400, 400, -72], [900, 1385, 320, -110]].flatMap(([x, y, l, d]) => leaf(t, x, y, l, d, 34, "#4b9446")), cut.oval(985, 960, 22, 60, "#8a4f35"), cut.oval(905, 1010, 20, 52, "#8a4f35")]; } },
    { id: "banana-grove", name: "Sagingan", draw: (t) => { const { cut, ink } = t; return [ink.box(0, 0, 1080, 1920, 0, "#e9efb4"), cut.oval(520, 420, 130, 130, "#fff6c8"), cut.path("M-20,900Q300,760 560,860Q820,760 1100,880V1400H-20Z", "#bcd486"),
      ...plant(t, 330, 1250, 420, 0.72, "#9cc56a"), ...plant(t, 770, 1250, 460, 0.72, "#9cc56a"), cut.path("M-20,1210Q300,1150 560,1200Q820,1150 1100,1220V1500H-20Z", "#8fb95c"),
      ...plant(t, 90, 1400, 720, 1.25, "#5fa648", true), ...plant(t, 1010, 1400, 800, 1.25, "#4b9446"),
      cut.path("M-20,1370Q300,1320 600,1370Q860,1400 1100,1340V1940H-20Z", "#a8743f"), cut.path("M-20,1540Q340,1480 700,1550Q900,1570 1100,1520V1940H-20Z", "#935f31"),
      ...leaf(t, 220, 1450, 260, 8, 40, "#c2b04a"), ...leaf(t, 900, 1470, 230, 172, 36, "#8fae4f"), cut.path("M560,1420q20,-34 60,-22q-6,26 -60,22Z", "#f6c445")]; } },
  ],
  props: [
    { id: "banana-plant", name: "Puno ng saging", size: 0.62, grip: [300, 440], draw: (t) => [...[[-165, 200], [-15, 200], [-130, 240], [-50, 240], [-90, 230]].flatMap(([d, l], i) => leaf(t, 300, 290, l, d, 50, i % 2 ? "#5fa648" : "#4b9446", 44)), t.cut.poly([[274, 290], [326, 290], [340, 500], [260, 500]], "#a9b065"), t.cut.path("M220,500Q300,460 380,500Q370,560 300,564Q230,560 220,500Z", "#8a5a35"), t.ink.line("M250,556l-14,18M300,562v20M350,556l14,18", "#8a5a35", 8)] },
    { id: "basket", name: "Basket ng saging", size: 0.5, grip: [300, 90], draw: ({ cut, ink }) => [ink.line("M130,300Q140,70 300,70Q460,70 470,300", "#8a5a35", 26), ...[[190, -10], [260, -40], [340, -40], [410, -10]].map(([x, d]) => cut.oval(x, 280 + d, 34, 84, "#f6c445")), cut.path("M90,300H510L456,540H144Z", "#d39a50"), ...[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((i) => ink.box(134 + r * 16 + i * 88 + (r % 2) * 34, 340 + r * 62, 44, 36, 5, "#a86b35"))), cut.box(76, 286, 448, 34, 16, "#a86b35")] },
    { id: "drum", name: "Tambol", size: 0.5, grip: [300, 330], draw: ({ cut, ink }) => [cut.path("M110,200L150,520Q300,570 450,520L490,200Z", "#d8483f"), ink.line("M120,240L190,520L260,250L330,535L390,250L440,510L482,240", "#fff3cf", 13), cut.oval(300, 200, 196, 66, "#8a4f35"), cut.oval(300, 190, 176, 52, "#fff3cf"), ink.line("M250,180L500,60M330,196L560,130", "#a86b45", 18), cut.oval(250, 180, 20, 16, "#f2a541"), cut.oval(330, 196, 20, 16, "#f2a541")] },
  ],
};
