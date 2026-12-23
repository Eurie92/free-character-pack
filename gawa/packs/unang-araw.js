// Unang Araw sa Trabaho: a new hire has one shift to survive a very Filipino job. Fiction, comedy.
export default {
  slug: "unang-araw", name: "Unang Araw sa Trabaho", line: "Isang bagong pasok. Isang shift. Isang trabahong hindi niya alam.",
  color: "#f2a541",
  cast: [
    { id: "nyubi", name: "Nyubi", role: "Bagong pasok", build: "adult", skin: "#fffdf6", brown: "#b97a4e", mood: "panic",
      hair: { style: "spiky", color: "#2b1c1a" }, face: { eyes: "big", freckles: true },
      top: { style: "polo", color: "#4aa7a0", accent: "#f3ead8" }, bottom: { style: "pants", color: "#3b4766" }, shoes: { color: "#e9e2d2" },
      custom: { front: (m, { cut, ink }) => [ink.line(`M${m.cx - 66},${m.T(0)}L${m.cx},${m.T(0.3)}L${m.cx + 66},${m.T(0)}`, "#d8483f", 13), cut.box(m.cx - 92, m.T(0.3), 184, 234, 16, "#fffaf0"), ink.box(m.cx - 62, m.T(0.3) + 26, 124, 96, 8, "#f2a541"), ink.oval(m.cx, m.T(0.3) + 66, 24, 28, "#b97a4e"), ink.line(`M${m.cx - 60},${m.T(0.3) + 154}h120M${m.cx - 60},${m.T(0.3) + 186}h76`, "#8b7f8a", 12)] } },
    { id: "maam-shift", name: "Ma'am Shift", role: "Supervisor", build: "tall", skin: "#fffdf6", brown: "#c98c5f", mood: "suspicious",
      hair: { style: "bun", color: "#4a2f2a" }, face: { lashes: true, glasses: "#d8483f", lips: "#b23a48" },
      top: { style: "blazer", color: "#7d3b6d", accent: "#f2a541" }, bottom: { style: "skirt", color: "#4a2549" }, shoes: { color: "#2a1b26" },
      extras: [{ style: "pens", color: "#3f7fd1", accent: "#f6c445" }, { style: "earrings", color: "#f6c445" }] },
    { id: "suki", name: "Suki", role: "Laging customer", build: "wide", skin: "#fffdf6", brown: "#8f5a3a", mood: "smug",
      hair: { style: "curly", color: "#6b6470" }, face: { mole: true, lips: "#c2455a" },
      top: { style: "duster", color: "#e2705f", accent: "#ffe3b8" }, shoes: { style: "tsinelas", color: "#3f7fd1" },
      extras: [{ style: "pouch", color: "#4aa7a0" }] },
  ],
  places: [
    { id: "counter", name: "Counter", draw: ({ cut, ink, dark }) => [ink.box(0, 0, 1080, 1920, 0, "#f7d9a8"), ...[0, 2, 4, 6, 8].map((i) => ink.box(i * 120, 0, 120, 1180, 0, "#f3cd92")), cut.box(110, 330, 860, 34, 8, "#a86b45"), cut.box(110, 610, 860, 34, 8, "#a86b45"), ...[170, 330, 500, 650, 810].flatMap((x, i) => [cut.box(x, 200, 100, 130, 18, ["#d8483f", "#4aa7a0", "#f2a541", "#7d3b6d", "#3f7fd1"][i]), cut.box(x + 10, 500, 90, 110, 45, ["#4aa7a0", "#e2705f", "#3f7fd1", "#f2a541", "#8fae4f"][i])]), ink.box(0, 1180, 1080, 740, 0, "#c9865a"), cut.box(-20, 1300, 1120, 90, 14, "#8a4f35"), cut.box(0, 1385, 1080, 560, 0, "#b4693f"), ...[1, 2, 3].map((i) => ink.box(i * 270 - 5, 1390, 10, 540, 0, dark("#b4693f", 0.2)))] },
    { id: "staff-room", name: "Staff room", draw: ({ cut, ink }) => [ink.box(0, 0, 1080, 1920, 0, "#bfe0d6"), ink.box(0, 1380, 1080, 540, 0, "#8fb9b0"), ...[0, 1, 2].flatMap((i) => [cut.box(60 + i * 190, 520, 180, 870, 12, ["#4aa7a0", "#3d8f92", "#4aa7a0"][i]), ink.line(`M${90 + i * 190},610h110M${90 + i * 190},640h110M${90 + i * 190},670h110`, "#2d6f73", 10), ink.oval(210 + i * 190, 960, 12, 12, "#f6c445")]), cut.oval(850, 420, 110, 110, "#fffaf0"), ink.line("M850,420V345M850,420L905,450", "#2a1b26", 14), cut.box(700, 1130, 320, 40, 12, "#a86b45"), cut.box(740, 1170, 36, 230, 8, "#8a4f35"), cut.box(950, 1170, 36, 230, 8, "#8a4f35"), cut.box(800, 1050, 80, 82, 14, "#d8483f")] },
  ],
  props: [
    { id: "id-lace", name: "ID", size: 0.5, grip: [300, 60], draw: ({ cut, ink }) => [ink.line("M210,50Q300,20 390,50L300,250Z", "#d8483f", 22), cut.box(170, 240, 260, 330, 26, "#fffaf0"), ink.box(215, 285, 170, 130, 12, "#f2a541"), ink.line("M215,460h170M215,505h110", "#8b7f8a", 18)] },
    { id: "time-card", name: "Time card", size: 0.42, grip: [300, 540], draw: ({ cut, ink }) => [cut.box(150, 40, 300, 520, 20, "#ffe3b8"), ink.box(150, 40, 300, 90, 20, "#d8483f"), ...[0, 1, 2, 3, 4].map((i) => ink.line(`M190,${190 + i * 70}h90M320,${190 + i * 70}h90`, "#a86b45", 14))] },
    { id: "bell", name: "Bell", size: 0.4, grip: [300, 480], draw: ({ cut, ink }) => [cut.oval(300, 160, 26, 26, "#f6c445"), cut.path("M110,430Q110,180 300,180Q490,180 490,430Z", "#f6c445"), cut.box(80, 425, 440, 60, 30, "#a86b45"), ink.line("M170,380Q180,270 260,235", "#fff3cf", 18)] },
  ],
};
