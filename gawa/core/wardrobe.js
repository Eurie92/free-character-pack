// Hair, hats, clothes and small extras. Each entry gets `m` (measures of this body) and its colours, and returns shapes.
// `m.P(u, v)` is a point on the head: (0,0) centre, (±1,0) the sides, (0,-1) the top, (0,1) the chin.
// `m.half(y)` is half the width of the torso at height y. `m.T(t)` is a height on the torso: 0 collar, 1 hem.
import { cut, ink, light, dark, DARK } from "./shapes.js";

const V = (m) => (strings, ...v) => strings.reduce((a, s, i) => a + s + (v[i] === undefined ? "" : Array.isArray(v[i]) ? m.P(...v[i]).join(",") : v[i]), "");
const cap = (m, side = 0.98, front = -0.42) => V(m)`M${[-side - 0.06, 0.02]}C${[-1.12, -0.75]} ${[-0.75, -1.2]} ${[0, -1.18]}C${[0.75, -1.2]} ${[1.12, -0.75]} ${[side + 0.06, 0.02]}L${[0.9, -0.12]}Q${[0.8, front]} ${[0.35, front - 0.06]}Q${[-0.4, front - 0.16]} ${[-0.78, front + 0.12]}L${[-0.9, -0.1]}Z`;

/** hair: { front(m,c), back(m,c) } */
export const HAIR = {
  none: {},
  short: { front: (m, c) => [cut.path(cap(m), c)] },
  buzz: { front: (m, c) => [ink.path(cap(m, 0.92, -0.52), c, 0.85)] },
  side: { front: (m, c) => [cut.path(V(m)`M${[-1.04, 0.05]}C${[-1.15, -0.8]} ${[-0.7, -1.24]} ${[0.1, -1.2]}C${[0.85, -1.18]} ${[1.1, -0.7]} ${[1.04, 0]}L${[0.9, -0.2]}Q${[0.75, -0.5]} ${[0.5, -0.66]}Q${[-0.1, -0.3]} ${[-0.78, -0.36]}L${[-0.9, -0.05]}Z`, c)] },
  spiky: { front: (m, c) => [cut.path(V(m)`M${[-1.02, 0]}L${[-1.12, -0.6]}L${[-0.86, -0.72]}L${[-0.84, -1.16]}L${[-0.46, -1.0]}L${[-0.2, -1.42]}L${[0.08, -1.06]}L${[0.42, -1.34]}L${[0.56, -0.96]}L${[0.96, -1.02]}L${[0.9, -0.66]}L${[1.12, -0.5]}L${[1.02, 0]}L${[0.88, -0.3]}L${[0.5, -0.52]}L${[0.2, -0.4]}L${[-0.1, -0.56]}L${[-0.5, -0.4]}L${[-0.88, -0.3]}Z`, c)] },
  curly: { front: (m, c) => [[-1.06, -0.36], [-0.86, -0.8], [-0.42, -1.08], [0.04, -1.16], [0.48, -1.06], [0.88, -0.78], [1.06, -0.34]].map(([u, v]) => cut.oval(...m.P(u, v), 58 * m.s, 58 * m.s, c)).concat([ink.oval(...m.P(0, -0.86), 116 * m.s, 58 * m.s, c)]) },
  afro: { back: (m, c) => [cut.oval(...m.P(0, -0.35), 236 * m.s, 226 * m.s, c)], front: (m, c) => [ink.path(cap(m, 0.96, -0.5), c)] },
  bob: { back: (m, c) => [cut.path(V(m)`M${[-1.1, -0.2]}C${[-1.1, -1.25]} ${[1.1, -1.25]} ${[1.1, -0.2]}L${[1.26, 0.86]}Q${[0, 1.1]} ${[-1.26, 0.86]}Z`, c)], front: (m, c) => [cut.path(cap(m, 1.0, -0.36), c)] },
  long: { back: (m, c) => [cut.path(V(m)`M${[-1.08, -0.2]}C${[-1.12, -1.25]} ${[1.12, -1.25]} ${[1.08, -0.2]}Q${[1.2, 1.2]} ${[1.42, 2.1]}Q${[0, 2.4]} ${[-1.42, 2.1]}Q${[-1.2, 1.2]} ${[-1.08, -0.2]}Z`, c)], front: (m, c) => [cut.path(V(m)`M${[-1.06, 0.2]}C${[-1.16, -1.25]} ${[1.16, -1.25]} ${[1.06, 0.2]}Q${[0.96, -0.5]} ${[0.04, -0.86]}Q${[-0.96, -0.5]} ${[-1.06, 0.2]}Z`, c)] },
  wavy: { back: (m, c) => [cut.path(V(m)`M${[-1.06, -0.2]}C${[-1.1, -1.25]} ${[1.1, -1.25]} ${[1.06, -0.2]}Q${[1.5, 0.3]} ${[1.2, 0.7]}Q${[1.6, 1.2]} ${[1.1, 1.6]}Q${[0, 1.9]} ${[-1.1, 1.6]}Q${[-1.6, 1.2]} ${[-1.2, 0.7]}Q${[-1.5, 0.3]} ${[-1.06, -0.2]}Z`, c)], front: (m, c) => [cut.path(cap(m, 1.0, -0.34), c)] },
  bun: { back: (m, c) => [cut.oval(...m.P(0, -1.3), 76 * m.s, 70 * m.s, c)], front: (m, c) => [cut.path(cap(m, 0.96, -0.5), c)] },
  lowbun: { back: (m, c) => [cut.oval(...m.P(0.95, 0.42), 72 * m.s, 72 * m.s, c)], front: (m, c) => [cut.path(cap(m, 0.98, -0.44), c)] },
  topknot: { back: (m, c) => [cut.path(V(m)`M${[-0.14, -1.05]}Q${[-0.5, -1.6]} ${[0, -1.66]}Q${[0.5, -1.6]} ${[0.14, -1.05]}Z`, c)], front: (m, c) => [cut.path(cap(m, 0.94, -0.56), c)] },
  ponytail: { back: (m, c) => [cut.path(V(m)`M${[0.6, -0.95]}Q${[1.7, -1.2]} ${[1.62, 0]}Q${[1.6, 0.6]} ${[1.3, 0.9]}Q${[1.36, 0]} ${[0.8, -0.4]}Z`, c)], front: (m, c) => [cut.path(cap(m, 0.96, -0.5), c)] },
  pigtails: { back: (m, c) => [-1, 1].map((k) => cut.path(V(m)`M${[k * 0.8, -0.3]}Q${[k * 1.7, -0.5]} ${[k * 1.5, 0.7]}Q${[k * 1.4, 1.1]} ${[k * 1.16, 0.96]}Q${[k * 1.2, 0.3]} ${[k * 0.8, 0.1]}Z`, c)), front: (m, c) => [cut.path(cap(m, 0.96, -0.46), c)] },
  braid: { back: (m, c) => [0.3, 0.66, 1.02, 1.38, 1.7].map((v, i) => cut.oval(...m.P(1.12 + i * 0.03, v), (46 - i * 4) * m.s, 42 * m.s, i % 2 ? light(c, 0.12) : c)), front: (m, c) => [cut.path(cap(m, 0.98, -0.44), c)] },
  balding: { front: (m, c) => [-1, 1].map((k) => cut.path(V(m)`M${[k * 1.05, 0.16]}Q${[k * 1.2, -0.5]} ${[k * 0.78, -0.72]}Q${[k * 0.84, -0.2]} ${[k * 0.9, 0.12]}Z`, c)) },
  combover: { front: (m, c) => [-1, 1].map((k) => cut.path(V(m)`M${[k * 1.05, 0.16]}Q${[k * 1.2, -0.5]} ${[k * 0.78, -0.72]}Q${[k * 0.84, -0.2]} ${[k * 0.9, 0.12]}Z`, c)).concat([ink.line(V(m)`M${[-0.7, -0.72]}Q${[0, -1.2]} ${[0.72, -0.76]}M${[-0.66, -0.62]}Q${[0, -1.06]} ${[0.62, -0.84]}`, c, 9 * m.s)]) },
  mohawk: { back: (m, c) => [cut.path(V(m)`M${[-0.3, -0.8]}L${[-0.42, -1.5]}L${[-0.12, -1.3]}L${[0.04, -1.68]}L${[0.2, -1.3]}L${[0.46, -1.48]}L${[0.3, -0.8]}Z`, c)], front: (m, c) => [ink.path(cap(m, 0.92, -0.6), dark(c, 0.3), 0.5)] },
  fringe: { back: (m, c) => HAIR.bob.back(m, c), front: (m, c) => [cut.path(V(m)`M${[-1.06, 0.16]}C${[-1.14, -1.25]} ${[1.14, -1.25]} ${[1.06, 0.16]}L${[0.9, -0.28]}Q${[0, -0.42]} ${[-0.9, -0.28]}Z`, c)] },
};

/** hat: (m, colour, accent) */
const dome = (m, v = -0.52, w = 1.08, h = -1.42) => V(m)`M${[-w, v]}C${[-w, h]} ${[w, h]} ${[w, v]}Q${[0, v - 0.14]} ${[-w, v]}Z`;
export const HATS = {
  cap: (m, c, a) => [cut.path(dome(m), c), cut.path(V(m)`M${[-0.2, -0.56]}Q${[0.8, -0.72]} ${[1.72, -0.42]}Q${[1.2, -0.3]} ${[-0.2, -0.42]}Z`, a), ink.oval(...m.P(0, -1.2), 11 * m.s, 9 * m.s, a)],
  beanie: (m, c, a) => [cut.path(dome(m, -0.45, 1.1, -1.55), c), cut.path(V(m)`M${[-1.14, -0.7]}Q${[0, -0.86]} ${[1.14, -0.7]}L${[1.12, -0.36]}Q${[0, -0.54]} ${[-1.12, -0.36]}Z`, a)],
  bucket: (m, c, a) => [cut.path(V(m)`M${[-0.82, -0.6]}L${[-0.66, -1.34]}Q${[0, -1.5]} ${[0.66, -1.34]}L${[0.82, -0.6]}Z`, c), cut.path(V(m)`M${[-0.84, -0.78]}Q${[0, -0.94]} ${[0.84, -0.78]}Q${[1.4, -0.5]} ${[1.42, -0.32]}Q${[0, -0.66]} ${[-1.42, -0.32]}Q${[-1.4, -0.5]} ${[-0.84, -0.78]}Z`, a)],
  straw: (m, c, a) => [cut.path(V(m)`M${[-0.78, -0.6]}Q${[-0.8, -1.42]} ${[0, -1.42]}Q${[0.8, -1.42]} ${[0.78, -0.6]}Z`, c), cut.path(V(m)`M${[-0.82, -0.86]}Q${[0, -1.0]} ${[0.82, -0.86]}L${[0.82, -0.62]}Q${[0, -0.78]} ${[-0.82, -0.62]}Z`, a), cut.path(V(m)`M${[-1.72, -0.42]}Q${[-0.8, -0.82]} ${[0, -0.8]}Q${[0.8, -0.82]} ${[1.72, -0.42]}Q${[0, -0.24]} ${[-1.72, -0.42]}Z`, c)],
  salakot: (m, c, a) => [cut.path(V(m)`M${[-1.7, -0.36]}Q${[-0.6, -1.1]} ${[0, -1.64]}Q${[0.6, -1.1]} ${[1.7, -0.36]}Q${[0, -0.66]} ${[-1.7, -0.36]}Z`, c), ink.line(V(m)`M${[-1.06, -0.7]}Q${[0, -0.98]} ${[1.06, -0.7]}M${[-0.6, -1.06]}Q${[0, -1.24]} ${[0.6, -1.06]}`, a, 8 * m.s), cut.oval(...m.P(0, -1.64), 15 * m.s, 15 * m.s, a)],
  chef: (m, c, a) => [cut.path(V(m)`M${[-0.8, -0.95]}Q${[-1.5, -1.3]} ${[-0.95, -1.8]}Q${[-0.5, -2.1]} ${[0, -1.94]}Q${[0.5, -2.1]} ${[0.95, -1.8]}Q${[1.5, -1.3]} ${[0.8, -0.95]}Z`, c), cut.path(V(m)`M${[-0.92, -1.06]}Q${[0, -1.18]} ${[0.92, -1.06]}L${[0.96, -0.54]}Q${[0, -0.7]} ${[-0.96, -0.54]}Z`, a)],
  hairnet: (m, c, a) => [cut.path(dome(m, -0.5, 1.14, -1.7), c, 0.85), ink.line(V(m)`M${[-1.08, -0.6]}Q${[0, -0.8]} ${[1.08, -0.6]}`, a, 10 * m.s)],
  helmet: (m, c, a) => [cut.path(V(m)`M${[-1.22, 0]}C${[-1.3, -1.65]} ${[1.3, -1.65]} ${[1.22, 0]}L${[1.02, 0]}Q${[1, -0.6]} ${[0, -0.66]}Q${[-1, -0.6]} ${[-1.02, 0]}Z`, c), cut.path(V(m)`M${[-0.16, -1.24]}Q${[0, -1.27]} ${[0.16, -1.24]}L${[0.14, -0.72]}Q${[0, -0.75]} ${[-0.14, -0.72]}Z`, a)],
  hardhat: (m, c, a) => [cut.path(dome(m, -0.6, 1.08, -1.6), c), cut.path(V(m)`M${[-0.14, -1.34]}h${28 * m.s * 1.5}L${[0.16, -0.66]}h${-32 * m.s * 1.5}Z`, a), cut.path(V(m)`M${[-1.3, -0.56]}Q${[0, -0.86]} ${[1.3, -0.56]}L${[1.26, -0.4]}Q${[0, -0.64]} ${[-1.26, -0.4]}Z`, c)],
  bandana: (m, c, a) => [cut.path(V(m)`M${[0.96, -0.6]}L${[1.5, -0.86]}L${[1.42, -0.5]}L${[1.56, -0.24]}Z`, c), cut.path(dome(m, -0.42, 1.08, -1.4), c), ...[[-0.5, -0.8], [0, -0.96], [0.5, -0.8]].map(([u, v]) => ink.oval(...m.P(u, v), 12 * m.s, 12 * m.s, a))],
  headband: (m, c) => [cut.path(V(m)`M${[-1.04, -0.62]}Q${[0, -0.86]} ${[1.04, -0.62]}L${[1.06, -0.36]}Q${[0, -0.6]} ${[-1.06, -0.36]}Z`, c)],
  headset: (m, c, a) => [ink.line(V(m)`M${[-1.08, 0]}C${[-1.24, -1.62]} ${[1.24, -1.62]} ${[1.08, 0]}`, c, 24 * m.s), cut.oval(...m.P(-1.1, 0.08), 32 * m.s, 48 * m.s, a), cut.oval(...m.P(1.1, 0.08), 32 * m.s, 48 * m.s, a), ink.line(V(m)`M${[-1.08, 0.3]}Q${[-0.9, 0.8]} ${[-0.42, 0.72]}`, c, 10 * m.s), ink.oval(...m.P(-0.4, 0.72), 15 * m.s, 12 * m.s, c)],
  beret: (m, c, a) => [cut.path(V(m)`M${[-0.95, -0.6]}Q${[-1.5, -1.4]} ${[0.1, -1.4]}Q${[1.4, -1.3]} ${[0.98, -0.64]}Q${[0, -0.86]} ${[-0.95, -0.6]}Z`, c), ink.line(V(m)`M${[0.05, -1.38]}l${8 * m.s},${-30 * m.s}`, a, 12 * m.s)],
  crown: (m, c, a) => [cut.path(V(m)`M${[-0.86, -0.7]}L${[-1.0, -1.6]}L${[-0.46, -1.2]}L${[0, -1.74]}L${[0.46, -1.2]}L${[1.0, -1.6]}L${[0.86, -0.7]}Q${[0, -0.86]} ${[-0.86, -0.7]}Z`, c), ...[-0.5, 0, 0.5].map((u) => ink.oval(...m.P(u, -0.96), 14 * m.s, 14 * m.s, a))],
  fedora: (m, c, a) => [cut.path(V(m)`M${[-0.8, -0.6]}L${[-0.64, -1.46]}Q${[-0.2, -1.3]} ${[0, -1.36]}Q${[0.3, -1.5]} ${[0.64, -1.42]}L${[0.8, -0.6]}Z`, c), cut.path(V(m)`M${[-0.82, -0.86]}Q${[0, -0.98]} ${[0.82, -0.86]}L${[0.84, -0.6]}Q${[0, -0.74]} ${[-0.84, -0.6]}Z`, a), cut.path(V(m)`M${[-1.46, -0.62]}Q${[-0.8, -0.72]} ${[0, -0.76]}Q${[0.8, -0.72]} ${[1.46, -0.62]}Q${[1.1, -0.4]} ${[0, -0.46]}Q${[-1.1, -0.4]} ${[-1.46, -0.62]}Z`, c)],
  party: (m, c, a) => [cut.path(V(m)`M${[-0.6, -0.86]}L${[0, -2]}L${[0.6, -0.86]}Q${[0, -1.02]} ${[-0.6, -0.86]}Z`, c), cut.oval(...m.P(0, -2), 24 * m.s, 24 * m.s, a)],
};

/** Printed patterns on a top. They follow the torso width, so nothing needs clipping. */
const PATTERNS = {
  stripes: (m, a) => [0.2, 0.42, 0.64, 0.86].map((t) => { const y = m.T(t), h = m.half(y) - 9; return ink.box(m.cx - h, y - 15, 2 * h, 30, 0, a); }),
  vstripes: (m, a) => [-0.66, -0.33, 0, 0.33, 0.66].map((u) => { const y0 = m.T(0.1), y1 = m.T(0.96); return ink.poly([[m.cx + u * m.half(y0) - 9, y0], [m.cx + u * m.half(y0) + 9, y0], [m.cx + u * m.half(y1) + 9, y1], [m.cx + u * m.half(y1) - 9, y1]], a); }),
  dots: (m, a) => [0.2, 0.42, 0.64, 0.86].flatMap((t, r) => (r % 2 ? [-0.6, 0, 0.6] : [-0.3, 0.3]).map((u) => ink.oval(m.cx + u * m.half(m.T(t)), m.T(t), 15, 15, a))),
  flowers: (m, a) => [[-0.55, 0.24], [0.4, 0.2], [-0.05, 0.48], [0.62, 0.6], [-0.6, 0.72], [0.12, 0.86]].flatMap(([u, t]) => { const x = m.cx + u * m.half(m.T(t)), y = m.T(t); return [0, 72, 144, 216, 288].map((d) => ink.oval(x + 15 * Math.cos((d * Math.PI) / 180), y + 15 * Math.sin((d * Math.PI) / 180), 11, 11, a)).concat(ink.oval(x, y, 8, 8, "#f6c445")); }),
  zigzag: (m, a) => [0.3, 0.6].map((t) => { const y = m.T(t), h = m.half(y) - 16, n = 6; return ink.line("M" + Array.from({ length: n + 1 }, (_, i) => `${m.cx - h + (2 * h * i) / n},${y + (i % 2 ? -18 : 18)}`).join("L"), a, 12); }),
  jeepney: (m, a, b) => [ink.box(m.cx - m.half(m.T(0.4)) + 8, m.T(0.36), 2 * m.half(m.T(0.4)) - 16, 16, 0, a), ink.star(m.cx, m.T(0.6), 40, a), ink.box(m.cx - m.half(m.T(0.8)) + 8, m.T(0.8), 2 * m.half(m.T(0.8)) - 16, 16, 0, b)],
  heart: (m, a) => { const x = m.cx, y = m.T(0.42); return [ink.path(`M${x},${y + 46}C${x - 84},${y - 10} ${x - 46},${y - 62} ${x},${y - 22}C${x + 46},${y - 62} ${x + 84},${y - 10} ${x},${y + 46}Z`, a)]; },
  star: (m, a) => [ink.star(m.cx, m.T(0.46), 54, a)],
  bolt: (m, a) => { const x = m.cx, y = m.T(0.46); return [ink.poly([[x + 14, y - 62], [x - 40, y + 10], [x - 6, y + 10], [x - 18, y + 62], [x + 40, y - 14], [x + 6, y - 14]], a)]; },
};
const buttons = (m, c, n = 4, x = m.cx) => Array.from({ length: n }, (_, i) => ink.oval(x, m.T(0.2 + (0.66 * i) / Math.max(1, n - 1)), 9, 9, c));
const collar = (m, c) => [-1, 1].map((k) => cut.path(`M${m.cx},${m.T(0.12)}L${m.cx + k * 26},${m.T(-0.02)}L${m.cx + k * 78},${m.T(0.02)}L${m.cx + k * 62},${m.T(0.17)}Z`, c));
const neckV = (m, c) => [ink.path(`M${m.cx - 48},${m.T(0)}L${m.cx},${m.T(0.2)}L${m.cx + 48},${m.T(0)}Z`, c)];
const hem = (m, c, y0 = 0.9, y1 = 1) => { const a = m.T(y0), b = m.T(y1); return [ink.poly([[m.cx - m.half(a) + 6, a], [m.cx + m.half(a) - 6, a], [m.cx + m.half(b) - 6, b - 4], [m.cx - m.half(b) + 6, b - 4]], c)]; };
const front = (m, c, u = 0.34) => { const a = m.T(0), b = m.T(1); return [ink.poly([[m.cx - 40, a], [m.cx + 40, a], [m.cx + u * m.half(b), b], [m.cx - u * m.half(b), b]], c)]; };
/** tops: { sleeve: "none"|"short"|"long", draw(m, colour, accent), skirt? } */
export const TOPS = {
  tee: { sleeve: "short", draw: (m, c, a) => [ink.path(`M${m.cx - 52},${m.T(0)}Q${m.cx},${m.T(0.16)} ${m.cx + 52},${m.T(0)}Z`, m.skin)] },
  sando: { sleeve: "none", draw: (m, c, a) => [ink.path(`M${m.cx - 66},${m.T(0)}Q${m.cx},${m.T(0.34)} ${m.cx + 66},${m.T(0)}Z`, m.skin)] },
  polo: { sleeve: "short", draw: (m, c, a) => [ink.box(m.cx - 16, m.T(0.1), 32, m.T(0.42) - m.T(0.1), 4, dark(c, 0.14)), ...collar(m, a), ink.oval(m.cx, m.T(0.24), 7, 7, light(c, 0.7)), ink.oval(m.cx, m.T(0.35), 7, 7, light(c, 0.7))] },
  buttonup: { sleeve: "short", draw: (m, c, a) => [ink.line(`M${m.cx},${m.T(0.14)}V${m.T(0.98)}`, dark(c, 0.2), 5), ...buttons(m, a, 5), ...collar(m, c)] },
  longsleeve: { sleeve: "long", draw: (m, c, a) => [ink.line(`M${m.cx},${m.T(0.14)}V${m.T(0.98)}`, dark(c, 0.2), 5), ...buttons(m, a, 5), ...collar(m, c)] },
  blouse: { sleeve: "short", draw: (m, c, a) => [...neckV(m, m.skin), cut.path(`M${m.cx},${m.T(0.2)}q-60,-34 -66,8q12,34 66,2q54,32 66,-2q-6,-42 -66,-8Z`, a)] },
  barong: { sleeve: "long", draw: (m, c, a) => [...front(m, light(c, 0.35), 0.3), ...[0.3, 0.46, 0.62, 0.78].flatMap((t) => [-1, 1].map((k) => ink.poly([[m.cx + k * 34, m.T(t) - 14], [m.cx + k * 48, m.T(t)], [m.cx + k * 34, m.T(t) + 14], [m.cx + k * 20, m.T(t)]], a))), ...buttons(m, a, 4), ...collar(m, c)] },
  hoodie: { sleeve: "long", draw: (m, c, a) => [cut.path(`M${m.cx - 104},${m.T(0.02)}Q${m.cx},${m.T(0.36)} ${m.cx + 104},${m.T(0.02)}Q${m.cx},${m.T(0.14)} ${m.cx - 104},${m.T(0.02)}Z`, dark(c, 0.12)), ink.line(`M${m.cx - 26},${m.T(0.2)}v64M${m.cx + 26},${m.T(0.2)}v64`, a, 9), cut.path(`M${m.cx - 78},${m.T(0.62)}h156l28,${m.T(0.9) - m.T(0.62)}h-212Z`, dark(c, 0.1))] },
  jacket: { sleeve: "long", draw: (m, c, a) => [...front(m, a, 0.36), ink.line(`M${m.cx - 40},${m.T(0)}L${m.cx - 0.36 * m.half(m.T(1))},${m.T(0.99)}M${m.cx + 40},${m.T(0)}L${m.cx + 0.36 * m.half(m.T(1))},${m.T(0.99)}`, dark(c, 0.25), 7)] },
  blazer: { sleeve: "long", draw: (m, c, a) => [ink.path(`M${m.cx - 62},${m.T(0)}L${m.cx},${m.T(0.56)}L${m.cx + 62},${m.T(0)}Z`, "#fbf4e6"), ...[-1, 1].map((k) => cut.path(`M${m.cx},${m.T(0.58)}L${m.cx + k * 40},${m.T(-0.02)}L${m.cx + k * 92},${m.T(0.02)}L${m.cx + k * 84},${m.T(0.26)}Z`, light(c, 0.12))), ink.path(`M${m.cx - 13},${m.T(0.06)}h26l8,${m.T(0.3) - m.T(0.06)}l-21,40l-21,-40Z`, a), ink.oval(m.cx, m.T(0.72), 9, 9, a)] },
  vest: { sleeve: "short", under: true, draw: (m, c, a) => { const y0 = m.T(0), y1 = m.T(1); return [-1, 1].flatMap((k) => [cut.poly([[m.cx + k * 52, y0], [m.cx + k * (m.half(y0) - 12), y0 + 8], [m.cx + k * (m.half(y1) - 2), y1], [m.cx + k * 26, y1]], c), ink.poly([[m.cx + k * 34, m.T(0.62)], [m.cx + k * (m.half(m.T(0.62)) - 6), m.T(0.62)], [m.cx + k * (m.half(m.T(0.7)) - 6), m.T(0.72)], [m.cx + k * 32, m.T(0.72)]], a)]); } },
  apron: { sleeve: "short", under: true, draw: (m, c, a) => [ink.line(`M${m.cx - 58},${m.T(0.24)}L${m.cx - 74},${m.T(0)}M${m.cx + 58},${m.T(0.24)}L${m.cx + 74},${m.T(0)}`, c, 16), cut.path(`M${m.cx - 72},${m.T(0.22)}H${m.cx + 72}L${m.cx + 82},${m.T(0.5)}Q${m.cx + m.half(m.T(0.6))},${m.T(0.52)} ${m.cx + m.half(m.T(0.7)) - 4},${m.T(0.6)}L${m.cx + m.half(m.T(1)) - 18},${m.T(1.16)}Q${m.cx},${m.T(1.24)} ${m.cx - m.half(m.T(1)) + 18},${m.T(1.16)}L${m.cx - m.half(m.T(0.7)) + 4},${m.T(0.6)}Q${m.cx - m.half(m.T(0.6))},${m.T(0.52)} ${m.cx - 82},${m.T(0.5)}Z`, c), ink.box(m.cx - 62, m.T(0.68), 124, 78, 14, a)] },
  overalls: { sleeve: "short", under: true, draw: (m, c, a) => [ink.line(`M${m.cx - 62},${m.T(0.4)}L${m.cx - 84},${m.T(0)}M${m.cx + 62},${m.T(0.4)}L${m.cx + 84},${m.T(0)}`, c, 28), cut.path(`M${m.cx - 84},${m.T(0.34)}H${m.cx + 84}L${m.cx + 92},${m.T(0.62)}L${m.cx + m.half(m.T(0.7))},${m.T(0.68)}L${m.cx + m.half(m.T(1))},${m.T(1.02)}H${m.cx - m.half(m.T(1))}L${m.cx - m.half(m.T(0.7))},${m.T(0.68)}L${m.cx - 92},${m.T(0.62)}Z`, c), ink.oval(m.cx - 60, m.T(0.42), 13, 13, a), ink.oval(m.cx + 60, m.T(0.42), 13, 13, a), ink.box(m.cx - 40, m.T(0.5), 80, 62, 10, dark(c, 0.18))] },
  duster: { sleeve: "short", skirt: [1.62, 1.35], draw: (m, c, a) => [ink.path(`M${m.cx - 56},${m.T(0)}Q${m.cx},${m.T(0.24)} ${m.cx + 56},${m.T(0)}Z`, m.skin), ...PATTERNS.flowers(m, a), ...[[-0.5, 1.12], [0.3, 1.2], [-0.1, 1.42], [0.66, 1.44], [-0.72, 1.46]].flatMap(([u, t]) => [ink.oval(m.cx + u * m.half(m.T(1)) * 1.1, m.T(t), 18, 18, a), ink.oval(m.cx + u * m.half(m.T(1)) * 1.1, m.T(t), 8, 8, "#f6c445")])] },
  dress: { sleeve: "short", skirt: [1.5, 1.5], draw: (m, c, a) => [ink.path(`M${m.cx - 56},${m.T(0)}Q${m.cx},${m.T(0.24)} ${m.cx + 56},${m.T(0)}Z`, m.skin), ...hem(m, a, 0.88, 0.99)] },
  terno: { sleeve: "short", puff: true, skirt: [1.7, 1.4], draw: (m, c, a) => [ink.path(`M${m.cx - 60},${m.T(0)}Q${m.cx},${m.T(0.3)} ${m.cx + 60},${m.T(0)}Z`, m.skin), ...hem(m, a, 0.86, 0.98)] },
  coat: { sleeve: "long", skirt: [1.36, 1.12], draw: (m, c, a) => [...front(m, a, 0.24), ...[-1, 1].map((k) => cut.path(`M${m.cx + k * 14},${m.T(0.42)}L${m.cx + k * 40},${m.T(-0.02)}L${m.cx + k * 96},${m.T(0.02)}L${m.cx + k * 82},${m.T(0.24)}Z`, light(c, 0.12))), ...buttons(m, a, 3, m.cx + 58).slice(1), ...[-1, 1].map((k) => ink.box(m.cx + k * 92 - 38, m.T(0.74), 76, 14, 5, dark(c, 0.25)))] },
};
export const patternOf = (m, name, a, b) => PATTERNS[name]?.(m, a, b ?? a) ?? [];
export const PATTERN_NAMES = Object.keys(PATTERNS);

/** Extras: { on: "body"|"head"|"back"|"over", draw(m, colour, accent) } — over = in front of the arms */
export const EXTRAS = {
  id: { on: "body", draw: (m, c, a) => [ink.line(`M${m.cx - 60},${m.T(0)}L${m.cx},${m.T(0.42)}L${m.cx + 60},${m.T(0)}`, c, 10), cut.box(m.cx - 42, m.T(0.42), 84, 108, 10, "#fffaf0"), ink.box(m.cx - 26, m.T(0.42) + 16, 52, 40, 6, a), ink.line(`M${m.cx - 26},${m.T(0.42) + 74}h52M${m.cx - 26},${m.T(0.42) + 90}h32`, "#8b7f8a", 7)] },
  scarf: { on: "body", draw: (m, c, a) => [cut.path(`M${m.cx + 30},${m.T(0.08)}h64l12,${m.T(0.6) - m.T(0.08)}h-70Z`, c), ink.line(`M${m.cx + 40},${m.T(0.5)}h60`, a, 10), cut.box(m.cx - m.half(m.T(0)) + 4, m.T(-0.07), 2 * m.half(m.T(0)) - 8, 76, 36, c)] },
  towel: { on: "over", draw: (m, c, a) => [cut.path(`M${m.cx - m.half(m.T(0)) - 6},${m.T(0.02)}q50,-34 78,6l16,${m.T(0.5) - m.T(0)}h-92Z`, c), ink.line(`M${m.cx - m.half(m.T(0)) + 4},${m.T(0.42)}h78`, a, 9)] },
  tape: { on: "body", draw: (m, c, a) => [ink.line(`M${m.cx - 72},${m.T(0.6)}L${m.cx - 62},${m.T(0)}M${m.cx + 72},${m.T(0.72)}L${m.cx + 62},${m.T(0)}`, c, 24), ink.line(`M${m.cx - 78},${m.T(0.5)}h14M${m.cx - 76},${m.T(0.38)}h14M${m.cx - 74},${m.T(0.26)}h14M${m.cx + 60},${m.T(0.6)}h14M${m.cx + 58},${m.T(0.46)}h14M${m.cx + 56},${m.T(0.32)}h14`, a, 5)] },
  necklace: { on: "body", draw: (m, c, a) => [ink.line(`M${m.cx - 58},${m.T(0.01)}Q${m.cx},${m.T(0.36)} ${m.cx + 58},${m.T(0.01)}`, c, 10), cut.oval(m.cx, m.T(0.2), 18, 18, a)] },
  bow: { on: "body", draw: (m, c, a) => [cut.poly([[m.cx, m.T(0.1)], [m.cx - 60, m.T(0.1) - 34], [m.cx - 60, m.T(0.1) + 34]], c), cut.poly([[m.cx, m.T(0.1)], [m.cx + 60, m.T(0.1) - 34], [m.cx + 60, m.T(0.1) + 34]], c), cut.oval(m.cx, m.T(0.1), 16, 18, a)] },
  tie: { on: "body", draw: (m, c, a) => [cut.path(`M${m.cx - 18},${m.T(0.03)}h36l-6,34l18,${m.T(0.6) - m.T(0.14)}l-30,36l-30,-36l18,${m.T(0.14) - m.T(0.6)}Z`, c), ink.line(`M${m.cx - 18},${m.T(0.36)}l34,-16M${m.cx - 22},${m.T(0.5)}l40,-18`, a, 9)] },
  belt: { on: "body", draw: (m, c, a) => [...hem(m, c, 0.88, 0.99), ink.box(m.cx - 24, m.T(0.88) - 4, 48, m.T(0.99) - m.T(0.88) + 6, 6, a)] },
  pouch: { on: "body", draw: (m, c, a) => [ink.line(`M${m.cx - m.half(m.T(0.86))},${m.T(0.82)}Q${m.cx},${m.T(0.96)} ${m.cx + m.half(m.T(0.86))},${m.T(0.82)}`, dark(c), 14), cut.box(m.cx - 62, m.T(0.82), 124, 76, 26, c), ink.line(`M${m.cx - 42},${m.T(0.82) + 24}h84`, a, 7)] },
  frontpack: { on: "body", draw: (m, c, a) => [ink.line(`M${m.cx - 66},${m.T(0.24)}L${m.cx - 84},${m.T(0)}M${m.cx + 66},${m.T(0.24)}L${m.cx + 84},${m.T(0)}`, dark(c), 20), cut.box(m.cx - 96, m.T(0.2), 192, m.T(0.86) - m.T(0.2), 40, c), cut.box(m.cx - 68, m.T(0.52), 136, m.T(0.8) - m.T(0.52), 20, light(c, 0.12)), ink.line(`M${m.cx - 50},${m.T(0.36)}h100`, a, 8)] },
  backpack: { on: "back", draw: (m, c, a) => [cut.box(m.cx - m.half(m.T(0.5)) - 44, m.T(0.02), 2 * m.half(m.T(0.5)) + 88, m.T(0.82) - m.T(0.02), 70, c)] },
  cape: { on: "back", draw: (m, c, a) => [cut.path(`M${m.cx - 110},${m.T(0)}L${m.cx + 110},${m.T(0)}L${m.cx + m.half(m.T(1)) + 110},${m.T(1.4)}q-60,-36 -110,0t-110,0t-110,0t-110,0Z`, c)] },
  wings: { on: "back", draw: (m, c, a) => [-1, 1].flatMap((k) => [cut.path(`M${m.cx + k * 80},${m.T(0.2)}C${m.cx + k * 220},${m.T(-0.3)} ${m.cx + k * 380},${m.T(-0.1)} ${m.cx + k * 360},${m.T(0.5)}Q${m.cx + k * 330},${m.T(0.44)} ${m.cx + k * 300},${m.T(0.64)}Q${m.cx + k * 260},${m.T(0.54)} ${m.cx + k * 220},${m.T(0.78)}Q${m.cx + k * 160},${m.T(0.64)} ${m.cx + k * 80},${m.T(0.7)}Z`, c)]) },
  pencil: { on: "head", draw: (m, c, a) => [cut.path(V(m)`M${[0.86, -0.34]}l${70 * m.s},${-34 * m.s}l${9 * m.s},${16 * m.s}l${-70 * m.s},${36 * m.s}Z`, c), ink.oval(...m.P(1.36, -0.52), 9 * m.s, 9 * m.s, a)] },
  pens: { on: "head", draw: (m, c, a) => [[-0.34, c, -24], [0.02, a, 2], [0.38, light(c, 0.35), 26]].map(([u, k, d]) => cut.path(V(m)`M${[u, -1.02]}l${d * m.s},${-104 * m.s}l${18 * m.s},${-2 * m.s}l${-d * m.s * 0.96},${108 * m.s}Z`, k)) },
  flower: { on: "head", draw: (m, c, a) => { const [x, y] = m.P(-0.84, -0.62); return [0, 72, 144, 216, 288].map((d) => cut.oval(x + 24 * Math.cos((d * Math.PI) / 180), y + 24 * Math.sin((d * Math.PI) / 180), 19, 19, c)).concat(ink.oval(x, y, 13, 13, a)); } },
  ribbon: { on: "head", draw: (m, c, a) => { const [x, y] = m.P(0.62, -0.96); return [cut.poly([[x, y], [x - 62, y - 38], [x - 58, y + 34]], c), cut.poly([[x, y], [x + 62, y - 34], [x + 58, y + 38]], c), cut.oval(x, y, 17, 17, a)]; } },
  earrings: { on: "head", draw: (m, c) => [-1, 1].map((k) => cut.oval(...m.P(k * 1.06, 0.38), 15 * m.s, 15 * m.s, c)) },
  mask: { on: "head", draw: (m, c, a) => [cut.path(V(m)`M${[-0.72, 0.24]}Q${[0, 0.1]} ${[0.72, 0.24]}Q${[0.66, 0.9]} ${[0, 0.95]}Q${[-0.66, 0.9]} ${[-0.72, 0.24]}Z`, c), ink.line(V(m)`M${[-0.4, 0.46]}H${m.P(0.4, 0)[0]}M${[-0.38, 0.62]}H${m.P(0.38, 0)[0]}`, a, 5)] },
  curlers: { on: "head", draw: (m, c, a) => [[-0.62, -0.78], [0, -1.02], [0.62, -0.78]].flatMap(([u, v]) => { const [x, y] = m.P(u, v); return [cut.box(x - 46 * m.s, y - 28 * m.s, 92 * m.s, 56 * m.s, 26 * m.s, c), ink.line(`M${x - 24 * m.s},${y - 18 * m.s}v${36 * m.s}M${x},${y - 18 * m.s}v${36 * m.s}M${x + 24 * m.s},${y - 18 * m.s}v${36 * m.s}`, a, 6 * m.s)]; }) },
};
