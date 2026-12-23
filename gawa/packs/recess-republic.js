// Recess Republic: one class runs itself like a tiny country while the teacher is out. Fiction, no real politics.
const PAPER = "#fffaf0", BLUE = "#6fa8dc", RED = "#d8483f", WOOD = "#a86b45";
const chair = ({ cut, ink }, x, y, c) => [cut.box(x + 14, y + 150, 22, 190, 6, "#7a4a33"), cut.box(x + 150, y + 150, 22, 190, 6, "#7a4a33"), cut.box(x, y - 60, 40, 220, 10, c), cut.box(x, y + 130, 190, 34, 10, c), cut.path(`M${x + 90},${y + 50}h140q26,0 26,26v14h-166Z`, "#c9865a"), ink.line(`M${x + 170},${y + 92}v40`, "#7a4a33", 16)];
export default {
  slug: "recess-republic", name: "Recess Republic", line: "Lumabas si Ma'am. Limang minuto. May gobyerno na agad.",
  color: "#4f86c6",
  cast: [
    { id: "president-papel", name: "President Papel", role: "Class president na may hawak ng papel", build: "kid", skin: "#fffdf6", brown: "#a9683f", mood: "smug",
      hair: { style: "short", color: "#2b1c1a" }, face: { eyes: "big" },
      top: { style: "polo", color: "#4f86c6", accent: "#dcebfa" }, bottom: { style: "shorts", color: "#2f4470" }, shoes: { color: "#2a1b26" },
      extras: [{ style: "cape", color: PAPER }],
      custom: {
        back: (m, { ink }) => [0.35, 0.65, 0.95, 1.22].map((t) => ink.line(`M${m.cx - 128 - t * 62},${m.T(t)}H${m.cx + 128 + t * 62}`, BLUE, 7)),
        front: (m, { cut }) => [cut.star(m.cx + 46, m.T(0.62), 44, "#f6c445", 8, 0.7), cut.oval(m.cx + 46, m.T(0.62), 20, 20, PAPER)],
        hat: (m, { cut, ink }) => [cut.poly([m.P(-0.86, -0.7), m.P(0, -2.05), m.P(0.86, -0.7)], PAPER), ink.line(`M${m.P(0, -2)}L${m.P(0, -0.9)}`, "#d9cdbb", 7), cut.poly([m.P(-1.42, -1.12), m.P(1.42, -1.12), m.P(1.06, -0.44), m.P(-1.06, -0.44)], PAPER), ink.line(`M${m.P(-1.26, -0.94)}L${m.P(1.26, -0.94)}M${m.P(-1.18, -0.77)}L${m.P(1.18, -0.77)}M${m.P(-1.1, -0.6)}L${m.P(1.1, -0.6)}`, BLUE, 7), ink.line(`M${m.P(-0.94, -1.1)}L${m.P(-0.8, -0.46)}`, RED, 8)],
      } },
    { id: "kalihim-ingay", name: "Kalihim Ingay", role: "Taga-lista ng maingay, siya ang pinakamaingay", build: "elder", skin: "#fffdf6", brown: "#d29a6a", mood: "angry",
      hair: { style: "pigtails", color: "#3a2430" }, face: { lashes: true, freckles: true },
      top: { style: "blouse", color: "#e8663d", accent: "#ffe3b8" }, bottom: { style: "skirt", color: "#8c2f39" }, shoes: { color: "#2a1b26" },
      extras: [{ style: "pencil", color: "#f6c445", accent: "#2a1b26" }],
      custom: { over: (m, { cut, ink }) => { const x = m.cx, y = m.T(0.66); return [ink.line(`M${x - 84},${m.T(0)}L${x - 96},${y}M${x + 84},${m.T(0)}L${x + 84},${y - 60}`, "#8c2f39", 12), cut.path(`M${x - 150},${y - 28}L${x + 120},${y - 124}V${y + 124}L${x - 150},${y + 28}Z`, "#f6c445"), cut.oval(x + 120, y, 44, 126, "#fff3cf"), ink.oval(x + 122, y, 28, 98, "#8c2f39"), cut.box(x - 184, y - 38, 44, 76, 14, RED), ink.line(`M${x - 70},${y - 40}L${x - 70},${y + 40}M${x + 10},${y - 66}V${y + 66}`, "#d99a1f", 9)]; } } },
    { id: "bida-bura", name: "Bida Bura", role: "May-ari ng nag-iisang pambura", build: "tiny", skin: "#fffdf6", brown: "#7d4b30", mood: "happy",
      hair: { style: "topknot", color: "#1f1720" }, face: { eyes: "big", lips: "#7a2f3a" },
      top: { style: "tee", color: "#5aa469", accent: "#dff0d8" }, bottom: { style: "shorts", color: "#2f5d4a" }, shoes: { style: "tsinelas", color: "#f6c445" },
      custom: {
        back: (m, { cut, ink }) => [cut.path("M262,470q0,-46 46,-50l366,-34q46,-4 50,42l12,150l-466,42Z", "#ef8a9a"), cut.poly([[262, 610], [742, 566], [790, 1190], [310, 1234]], "#4f86c6"), ink.poly([[270, 690], [748, 646], [756, 752], [278, 796]], PAPER), ink.line("M330,470l120,-11", "#f9c3ca", 18), ink.oval(620, 430, 9, 9, "#8d5560"), ink.oval(650, 462, 7, 7, "#8d5560")],
        front: (m, { ink }) => [ink.line(`M${m.cx - 74},${m.T(0.02)}V${m.T(0.94)}M${m.cx + 74},${m.T(0.02)}V${m.T(0.94)}`, "#f6c445", 22)],
      } },
  ],
  places: [
    { id: "classroom", name: "Classroom", draw: (k) => { const { cut, ink } = k; return [
      ink.box(0, 0, 1080, 1920, 0, "#fae7bd"), ink.box(0, 1020, 1080, 340, 0, "#86b89a"), ink.box(0, 1006, 1080, 18, 0, "#5f9478"), ink.box(0, 1350, 1080, 570, 0, "#c08a5c"), ink.line("M0,1470H1080M0,1640H1080M260,1350L160,1920M540,1350V1920M820,1350L920,1920", "#a87449", 7),
      ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => cut.poly([[20 + i * 134, 250], [120 + i * 134, 250], [70 + i * 134, 334]], [RED, "#f6c445", "#4f86c6", "#5aa469"][i % 4])), ink.line("M0,250H1080", "#8b6b52", 7),
      cut.box(50, 400, 640, 470, 14, WOOD), ink.box(76, 426, 588, 418, 6, "#2f5d4a"), ink.line("M130,500h210M130,560h150M130,620h180", "#dfeee2", 10), ink.line("M430,500h170v150h-170ZM430,575h170M515,500v150", "#dfeee2", 8), ink.line("M130,740q50,-50 100,0t100,0t100,0", "#f6c445", 9), cut.box(40, 866, 660, 28, 8, "#7a4a33"), cut.box(150, 840, 96, 30, 6, "#ef8a9a"), cut.box(300, 852, 60, 14, 6, PAPER),
      cut.box(760, 400, 270, 480, 8, WOOD), ink.box(780, 420, 230, 440, 0, "#a9dbe8"), ...[0, 1, 2, 3, 4, 5, 6].map((i) => cut.box(780, 432 + i * 62, 230, 34, 4, "#d8f0f2")), ink.line("M895,420V860", WOOD, 12),
      ...chair(k, 30, 1090, "#b9744a"), ...chair(k, 800, 1090, "#b9744a"),
      ink.line("M738,950L716,1230", "#d9a441", 18), cut.path("M716,1220q-60,60 -56,136h110q0,-86 -54,-136Z", "#c9b458"), ink.box(698, 1216, 38, 18, 4, RED)]; } },
    { id: "canteen", name: "Canteen", draw: ({ cut, ink }) => [
      ink.box(0, 0, 1080, 1920, 0, "#bfe3dc"), ink.box(0, 1340, 1080, 580, 0, "#d8b48a"), ink.line("M0,1460H1080M0,1620H1080M200,1340L60,1920M540,1340V1920M880,1340L1020,1920", "#c39c70", 7),
      cut.box(80, 440, 920, 640, 10, "#7a4a33"), ink.box(110, 470, 860, 520, 0, "#f3cf8e"), cut.box(110, 640, 860, 22, 4, WOOD),
      ...[150, 260, 370].map((x, i) => cut.box(x, 540, 76, 100, 16, ["#d8483f", "#f6c445", "#5aa469"][i])), ...[560, 660, 760, 860].map((x) => cut.path(`M${x},636q40,-90 80,0Z`, "#e0a052")),
      ink.line("M220,662V720", "#7a4a33", 8), ...[-30, 0, 30].map((d) => cut.path(`M${220 + d * 0.4},716q${d * 1.8 - 20},60 ${d},120q34,-50 ${24 - d * 0.4},-120Z`, "#f6c445")),
      cut.box(620, 720, 300, 180, 10, "#2f5d4a"), ink.line("M650,764h130M650,804h100M650,844h150M850,764h40M850,804h40M850,844h40", "#dfeee2", 10),
      ...Array.from({ length: 9 }, (_, i) => cut.path(`M${i * 120},330h120v120a60,50 0 0 1 -120,0Z`, i % 2 ? PAPER : RED)),
      cut.box(50, 980, 980, 50, 10, "#c9865a"), cut.box(80, 1028, 920, 320, 6, "#4f86c6"), ...[0, 1, 2, 3].map((i) => ink.box(108 + i * 222, 1066, 196, 240, 10, "#6a9ad4")),
      cut.path("M330,980q-14,-110 90,-110t90,110Z", "#c9ced6"), ink.line("M500,930q60,-10 60,-50M360,880q60,-70 120,0", "#8f97a3", 14), cut.box(140, 936, 130, 46, 20, PAPER), ink.oval(205, 936, 54, 20, "#e8a33d"),
      cut.box(-60, 1370, 420, 36, 10, WOOD), cut.box(40, 1404, 30, 130, 6, "#7a4a33"), cut.box(270, 1404, 30, 130, 6, "#7a4a33"), cut.box(740, 1370, 420, 36, 10, WOOD), cut.box(800, 1404, 30, 130, 6, "#7a4a33"), cut.box(1010, 1404, 30, 130, 6, "#7a4a33")] },
  ],
  props: [
    { id: "intermediate-pad", name: "Papel", size: 0.5, grip: [300, 540], draw: ({ cut, ink }) => [cut.box(110, 60, 380, 500, 10, "#e9dfc8"), cut.path("M100,40H480V300H300V540H100Z", PAPER), ink.box(100, 40, 380, 44, 6, RED), ink.line("M112,140H468M112,200H468M112,260H468M112,320H290M112,380H290M112,440H290M112,500H290", BLUE, 7), ink.line("M166,90V534", "#ef8a9a", 7), ink.line("M300,540V300H480", "#c9bda5", 9)] },
    { id: "recess-bell", name: "Bell", size: 0.42, grip: [300, 90], draw: ({ cut, ink }) => [cut.box(262, 30, 76, 170, 30, WOOD), cut.oval(300, 490, 42, 42, "#7a4a33"), cut.path("M250,190h100q30,20 40,130q10,90 80,130v36H130v-36q70,-40 80,-130q10,-110 40,-130Z", "#f6c445"), ink.line("M150,452H450", "#c98f1c", 14), ink.line("M262,240q-20,60 -26,120", "#fff3cf", 16), ink.line("M70,300q-30,60 0,120M530,300q30,60 0,120", "#e8663d", 14)] },
    { id: "noisy-list", name: "Listahan ng maingay", size: 0.5, grip: [300, 540], draw: ({ cut, ink }) => [cut.box(120, 40, 360, 520, 24, WOOD), cut.box(148, 90, 304, 440, 6, PAPER), cut.box(220, 24, 160, 74, 16, "#8f97a3"), ink.line("M180,160h110M180,230h150M180,300h90M180,370h130M180,440h100", "#6b6470", 14), ink.line("M350,140v40M368,140v40M386,140v40M404,140v40M342,176L414,144M350,350v40M368,350v40", RED, 8), ink.line("M166,204q90,-30 190,4q30,44 -40,56q-100,14 -152,-10q-26,-30 6,-52", RED, 9)] },
  ],
};
