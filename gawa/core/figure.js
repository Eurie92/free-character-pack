// One recipe in, one flat stick figure out. The same joints drive the pictures, the walk and the 3D model.
import { cut, ink, light, dark, DARK, OUTLINE, OUTLINE_W, I, mul, move, scale, turn, at, svgShapes } from "./shapes.js";
import { face, FACES } from "./face.js";
import { HAIR, HATS, TOPS, EXTRAS, patternOf } from "./wardrobe.js";

// Figures are drawn around x = 500 with the floor at y = 1520. VIEW leaves room for wide arms and tall hats.
export const FLOOR = 1520, VIEW = { x: -150, y: -200, w: 1300, h: 1800 };
// head: [centre y, scale] · torso: [top, bottom, width at top, width at bottom] · arm: [reach out, y, upper, lower, thickness] · leg: [gap, y, upper, lower, thickness]
export const BUILDS = {
  adult: { head: [400, 1], torso: [562, 985, 250, 296], arm: [112, 622, 178, 160, 76], leg: [70, 968, 256, 252, 88] },
  tall: { head: [330, 0.96], torso: [486, 945, 236, 264], arm: [106, 546, 200, 184, 70], leg: [64, 928, 280, 268, 80] },
  wide: { head: [410, 1.04], torso: [574, 1020, 300, 430], arm: [138, 640, 176, 156, 84], leg: [96, 1000, 240, 236, 98] },
  elder: { head: [500, 0.98], torso: [656, 1052, 236, 304], arm: [106, 712, 162, 150, 68], leg: [70, 1036, 224, 216, 78] },
  kid: { head: [700, 0.96], torso: [852, 1138, 190, 232], arm: [84, 898, 122, 112, 60], leg: [54, 1122, 180, 174, 70] },
  tiny: { head: [860, 1], torso: [1018, 1262, 196, 240], arm: [86, 1058, 104, 94, 56], leg: [58, 1250, 118, 108, 66] },
};
// Arms: [upper out, lower out, in front of the face?]; out = away from the body. Legs the same.
export const POSES = {
  stand: { L: [20, -22], R: [20, -22] },
  talk: { L: [10, -8], R: [26, 88] },
  point: { L: [46, -104], R: [84, 2] },
  hips: { L: [54, -98], R: [54, -98] },
  wave: { L: [9, -7], R: [118, 44], head: 4 },
  think: { L: [30, -112], R: [74, -190, 1], head: 5 },
  shrug: { L: [24, 92], R: [24, 92], head: -6 },
  cheer: { L: [150, 14], R: [150, 14], legs: [[10, -4], [10, -4]] },
  scared: { L: [76, -192, 1], R: [76, -192, 1], legs: [[-3, 6], [-3, 6]] },
  hold: { L: [9, -7], R: [30, 72], prop: "R" },
  carry: { L: [22, -84, 1], R: [22, -84, 1], prop: "both" },
  back: { L: [9, -7], R: [9, -7], back: true },
};
/** The walk at moment u (0 to 1 is one full cycle of two steps). */
export const walkAt = (u) => {
  const t = u * 2 * Math.PI, s = Math.sin(t), c = Math.cos(t);
  const leg = (q, r) => [q * 27, 8 + 46 * Math.max(0, r)];
  return { side: true, legs: [leg(s, c), leg(-s, -c)], swing: [-s * 30, s * 30], head: -1.5 * Math.cos(2 * t), lean: 2 };
};
export const WALK = Array.from({ length: 8 }, (_, i) => walkAt(i / 8));

/** A person in their brown skin tone instead of the white face. */
export const inBrown = (r) => (r.brown ? { ...r, skin: r.brown } : r);
// Arms and legs of every character are black sticks this thick.
const LIMB = 22;
const capsule = (x, y, len, w, fill, over = 0) => cut.box(x - w / 2, y - w / 2, w, len + w + over, w / 2, fill);

/** The measures of a body, given to every drawing function. */
export function measure(r) {
  const b = BUILDS[r.build] ?? BUILDS.adult, k = 1.34 * (r.headSize ?? 1), hs = b.head[1], hy = b.head[0] - 176 * hs * (k - 1), s = hs * k, [t0, t1, w0, w1] = b.torso, w = 300 * s, h = 352 * s;
  const m = { cx: 500, s, skin: r.skin ?? "#fffdf6", head: { x: 500, y: hy, w, h }, torso: { y0: t0, y1: t1 }, arm: [...(r.arm ?? [b.arm[0] + 14, b.arm[1] + 26, b.arm[2], b.arm[3]]).slice(0, 4), LIMB], leg: [...(r.leg ?? [b.leg[0] * 0.72, ...b.leg.slice(1)]).slice(0, 4), LIMB] };
  m.P = (u, v) => [+(500 + (u * w) / 2).toFixed(1), +(hy + (v * h) / 2).toFixed(1)];
  m.T = (t) => +(t0 + (t1 - t0) * t).toFixed(1);
  m.half = (y) => (w0 + (w1 - w0) * Math.max(0, Math.min(1.2, (y - t0) / (t1 - t0)))) / 2;
  return m;
}
const riceHead = (m) => { const [x, y] = [m.head.x, m.head.y], a = m.head.w / 2, b = m.head.h / 2; return `M${x},${y - b}C${x + a * 0.72},${y - b} ${x + a * 1.02},${y - b * 0.5} ${x + a},${y + b * 0.08}C${x + a * 0.98},${y + b * 0.68} ${x + a * 0.56},${y + b} ${x},${y + b}C${x - a * 0.56},${y + b} ${x - a * 0.98},${y + b * 0.68} ${x - a},${y + b * 0.08}C${x - a * 1.02},${y - b * 0.5} ${x - a * 0.72},${y - b} ${x},${y - b}Z`; };
const call = (fn, m) => (fn ? fn(m, { cut, ink, light, dark, DARK }) : []);

const EARS = {
  round: (m, c, i) => [-1, 1].flatMap((k) => [cut.oval(...m.P(k * 0.78, -0.82), 58 * m.s, 58 * m.s, c), ink.oval(...m.P(k * 0.78, -0.82), 32 * m.s, 32 * m.s, i)]),
  point: (m, c, i) => [-1, 1].flatMap((k) => { const [x, y] = m.P(k * 0.62, -0.72); return [cut.path(`M${x - 60 * m.s},${y + 26 * m.s}L${x + k * 34 * m.s},${y - 128 * m.s}L${x + 60 * m.s},${y + 26 * m.s}Z`, c), ink.path(`M${x - 28 * m.s},${y}L${x + k * 26 * m.s},${y - 82 * m.s}L${x + 30 * m.s},${y}Z`, i)]; }),
  long: (m, c, i) => [-1, 1].flatMap((k) => [cut.oval(...m.P(k * 0.44, -1.36), 42 * m.s, 122 * m.s, c), ink.oval(...m.P(k * 0.44, -1.32), 20 * m.s, 86 * m.s, i)]),
  side: (m, c, i) => [-1, 1].flatMap((k) => { const [x, y] = m.P(k * 0.92, -0.4); return [cut.path(`M${x},${y - 34 * m.s}Q${x + k * 120 * m.s},${y - 66 * m.s} ${x + k * 128 * m.s},${y + 6 * m.s}Q${x + k * 66 * m.s},${y + 54 * m.s} ${x},${y + 34 * m.s}Z`, c), ink.path(`M${x + k * 20 * m.s},${y - 10 * m.s}Q${x + k * 96 * m.s},${y - 36 * m.s} ${x + k * 100 * m.s},${y + 6 * m.s}Q${x + k * 56 * m.s},${y + 30 * m.s} ${x + k * 20 * m.s},${y + 16 * m.s}Z`, i)]; }),
  flop: (m, c) => [-1, 1].map((k) => { const [x, y] = m.P(k * 0.8, -0.66); return cut.path(`M${x},${y}Q${x + k * 96 * m.s},${y - 20 * m.s} ${x + k * 80 * m.s},${y + 170 * m.s}Q${x + k * 20 * m.s},${y + 176 * m.s} ${x},${y + 50 * m.s}Z`, c); }),
  none: () => [],
};
const HORNS = {
  carabao: (m, c) => [-1, 1].map((k) => { const [x, y] = m.P(k * 0.5, -0.82); return cut.path(`M${x},${y + 22 * m.s}Q${x + k * 200 * m.s},${y + 10 * m.s} ${x + k * 210 * m.s},${y - 150 * m.s}Q${x + k * 150 * m.s},${y - 50 * m.s} ${x},${y - 40 * m.s}Z`, c); }),
  goat: (m, c) => [-1, 1].map((k) => { const [x, y] = m.P(k * 0.36, -0.9); return cut.path(`M${x - 24 * m.s},${y + 10 * m.s}Q${x + k * 20 * m.s},${y - 130 * m.s} ${x + k * 96 * m.s},${y - 126 * m.s}Q${x + k * 50 * m.s},${y - 60 * m.s} ${x + 24 * m.s},${y + 10 * m.s}Z`, c); }),
};
// Snouts sit under the mouth. They return shapes and where the mouth goes.
const SNOUTS = {
  none: () => [],
  muzzle: (m, c, n) => { const [x, y] = m.P(0, 0.44); return [cut.oval(x, y, 92 * m.s, 74 * m.s, c), ink.oval(x, y - 42 * m.s, 28 * m.s, 19 * m.s, n)]; },
  wide: (m, c, n) => { const [x, y] = m.P(0, 0.5); return [cut.oval(x, y, 142 * m.s, 86 * m.s, c), ink.oval(x - 50 * m.s, y - 34 * m.s, 17 * m.s, 12 * m.s, n), ink.oval(x + 50 * m.s, y - 34 * m.s, 17 * m.s, 12 * m.s, n)]; },
  pig: (m, c, n) => { const [x, y] = m.P(0, 0.22); return [cut.oval(x, y, 62 * m.s, 42 * m.s, c), ink.oval(x - 22 * m.s, y, 10 * m.s, 16 * m.s, n), ink.oval(x + 22 * m.s, y, 10 * m.s, 16 * m.s, n)]; },
  beak: (m, c) => { const [x, y] = m.P(0, 0.3); return [cut.path(`M${x - 58 * m.s},${y - 6 * m.s}Q${x},${y - 66 * m.s} ${x + 58 * m.s},${y - 6 * m.s}Q${x},${y + 22 * m.s} ${x - 58 * m.s},${y - 6 * m.s}Z`, c)]; },
  bill: (m, c, n) => { const [x, y] = m.P(0, 0.34); return [cut.path(`M${x - 110 * m.s},${y + 6 * m.s}Q${x - 60 * m.s},${y - 60 * m.s} ${x},${y - 56 * m.s}Q${x + 60 * m.s},${y - 60 * m.s} ${x + 110 * m.s},${y + 6 * m.s}Q${x},${y + 32 * m.s} ${x - 110 * m.s},${y + 6 * m.s}Z`, c), ink.oval(x - 22 * m.s, y - 28 * m.s, 7 * m.s, 6 * m.s, n), ink.oval(x + 22 * m.s, y - 28 * m.s, 7 * m.s, 6 * m.s, n)]; },
};
const TAILS = {
  none: () => [],
  thin: (m, c) => [ink.line(`M${m.cx + m.half(m.T(0.9)) - 20},${m.T(0.86)}q130,30 120,-120q-4,-60 44,-66`, c, 24)],
  tuft: (m, c) => [ink.line(`M${m.cx + m.half(m.T(0.9)) - 20},${m.T(0.86)}q120,20 128,130`, c, 20), cut.oval(m.cx + m.half(m.T(0.9)) + 108, m.T(0.86) + 146, 26, 44, dark(c))],
  curl: (m, c) => [ink.line(`M${m.cx + m.half(m.T(0.8)) - 14},${m.T(0.78)}q90,20 76,-36q-26,-44 -46,4q0,44 78,20`, c, 18)],
  bushy: (m, c) => [cut.path(`M${m.cx + m.half(m.T(0.9)) - 40},${m.T(0.94)}q220,40 210,-170q-6,-90 -74,-120q20,110 -40,150q-50,34 -110,40Z`, c)],
  feathers: (m, c) => [-30, 0, 30].map((d, i) => cut.path(`M${m.cx + m.half(m.T(0.8)) - 40},${m.T(0.86)}Q${m.cx + 260},${m.T(0.5) + d * 2.4} ${m.cx + 330 - Math.abs(d)},${m.T(0.1) + d * 4}Q${m.cx + 330},${m.T(0.7) + d * 2} ${m.cx + m.half(m.T(0.8)) - 40},${m.T(0.96)}Z`, i === 1 ? light(c, 0.15) : c)),
  thick: (m, c) => [cut.path(`M${m.cx + 60},${m.T(0.7)}Q${m.cx + 280},${m.T(1.1)} ${m.cx + 390},${m.T(0.96)}Q${m.cx + 330},${m.T(1.5)} ${m.cx + 40},${m.T(1.02)}Z`, c)],
};
export const ANIMAL_PARTS = { ears: Object.keys(EARS), horns: Object.keys(HORNS), snout: Object.keys(SNOUTS), tail: Object.keys(TAILS) };

function limbs(r, m) {
  const n = [], skin = r.limbColor ?? OUTLINE, [ax, ay, up, lo, aw] = m.arm, [lx, ly, tu, tl, lw] = m.leg;
  for (const [id, k] of [["L", -1], ["R", 1]]) {
    const x = m.cx + k * ax, y = ay, e = y + up, h = e + lo;
    n.push({ id: "arm" + id, parent: "body", pivot: [x, y], z: 4, shapes: [capsule(x, y, up, aw, skin)] });
    n.push({ id: "fore" + id, parent: "arm" + id, pivot: [x, e], z: 4.1, shapes: [cut.box(x - aw / 2, e - aw / 2, aw, lo + aw / 2 + 6, aw / 2.4, skin)] });
    const hand = r.hands === "hoof" ? [cut.box(x - aw * 0.56, h - 6, aw * 1.12, aw * 0.96, 16, r.hoof ?? DARK)] : [cut.oval(x, h + aw * 0.36, aw * 0.56, aw * 0.6, r.gloves ?? skin), cut.oval(x - k * aw * 0.46, h + aw * 0.14, aw * 0.2, aw * 0.3, r.gloves ?? skin)];
    n.push({ id: "hand" + id, parent: "fore" + id, pivot: [x, h], z: 4.05, shapes: hand, grip: [x, h + aw * 0.4] });
    const X = m.cx + k * lx, knee = ly + tu, ankle = knee + tl, sh = r.shoes ?? {}, col = sh.color ?? "#5b3a2e";
    n.push({ id: "leg" + id, parent: "root", pivot: [X, ly], z: 1, shapes: [capsule(X, ly, tu, lw, skin)] });
    const shoe = (dir) => { const L = 44, d = dir * 34, y1 = FLOOR; const base = [Math.min(X - L * 0.7, X - L * 0.7 + Math.min(0, d)), L * 1.4 + Math.abs(d)];
      switch (sh.style) {
        case "none": return r.hands === "hoof" ? [cut.box(X - lw * 0.6, ankle - 6, lw * 1.2, y1 - ankle + 6, 12, r.hoof ?? DARK)] : [cut.box(base[0], y1 - 46, base[1], 46, 23, skin)];
        case "tsinelas": return [cut.box(base[0], y1 - 52, base[1], 42, 21, skin), cut.box(base[0] - 5, y1 - 20, base[1] + 10, 20, 9, col), ink.line(`M${X - 22},${y1 - 48}L${X + d * 0.7},${y1 - 24}L${X + 24},${y1 - 48}`, dark(col, 0.2), 10)];
        case "boots": return [cut.box(X - lw * 0.62, ankle - lw * 1.1, lw * 1.24, y1 - ankle + lw * 1.1, 14, col), cut.box(base[0] - 4, y1 - 56, base[1] + 8, 56, 24, col), ink.box(base[0], y1 - 14, base[1], 14, 5, dark(col, 0.4))];
        case "claws": return [cut.path(`M${X - 14},${ankle}h28l${54},${y1 - ankle}l-34,-16l-34,16l-34,-16l-34,16Z`, col)];
        default: return [cut.box(base[0], y1 - 54, base[1], 54, 25, col), ink.box(base[0] + 2, y1 - 13, base[1] - 4, 13, 5, light(col, 0.6))];
      } };
    n.push({ id: "shin" + id, parent: "leg" + id, pivot: [X, knee], z: 0.9, shapes: [cut.box(X - lw / 2, knee - lw / 2, lw, tl + lw / 2 + 4, lw / 2.4, skin)] });
    n.push({ id: "foot" + id, parent: "shin" + id, pivot: [X, ankle], z: 1.1, shapes: shoe(k), side: shoe(1), floor: [X, FLOOR] });
  }
  return n;
}

/** Build the figure in its rest pose. opts: { expr, open, mouth, look, back, side } */
export function build(r, o = {}) {
  const m = Object.assign(measure(r), { back: !!o.back }), nodes = [{ id: "root", pivot: [m.cx, FLOOR], z: 0, shapes: [] }], thing = r.kind === "thing", animal = r.kind === "animal", C = r.custom ?? {};
  const top = r.top ? TOPS[r.top.style] : null, hip = [m.cx, m.torso.y1 - 20], fur = m.skin, F = r.face ?? {};
  const expr = o.expr ?? r.mood ?? "neutral", fo = { ...F, skin: F.skin ?? fur, expr, open: o.open, mouth: o.mouth, only: o.only, look: o.look ?? 0 };
  const back = [], body = [], over = [];
  if (animal && r.animal?.tail) back.push(...(TAILS[r.animal.tail] ?? TAILS.none)(m, r.animal.tailColor ?? fur));
  const extras = (r.extras ?? []).map((e) => (typeof e === "string" ? { style: e } : e));
  const extra = (on) => extras.filter((e) => EXTRAS[e.style]?.on === on).flatMap((e) => EXTRAS[e.style].draw(m, e.color ?? "#d8483f", e.accent ?? "#f6c445"));
  back.push(...extra("back"), ...call(C.back, m));
  if (thing) body.push(...call(C.body, m));
  else {
    const { y0, y1 } = m.torso, a = m.half(y0), b = m.half(y1), base = r.top ? (top?.under ? r.top.under ?? "#f3ead8" : r.top.color) : fur;
    if (top?.skirt || r.bottom?.style === "skirt") { const [len, flare] = top?.skirt ?? [1.5, 1.3], Y = m.T(len), q = b * flare, c = top?.skirt ? r.top.color : r.bottom.color; body.push(cut.path(`M${m.cx - b + 4},${y1 - 70}H${m.cx + b - 4}L${m.cx + q},${Y}Q${m.cx},${Y + 34} ${m.cx - q},${Y}Z`, c)); }
    { const q = m.cx, c = b * 1.02, yb = y1 + 26, bean = `M${q},${y0 - 24}C${q + a},${y0 - 24} ${q + a * 1.12},${y0 + 60} ${q + c},${y0 + (y1 - y0) * 0.62}C${q + c * 1.04},${yb - 18} ${q + c * 0.72},${yb} ${q},${yb}C${q - c * 0.72},${yb} ${q - c * 1.04},${yb - 18} ${q - c},${y0 + (y1 - y0) * 0.62}C${q - a * 1.12},${y0 + 60} ${q - a},${y0 - 24} ${q},${y0 - 24}Z`; m.bean = bean; body.push(cut.path(bean, base)); if (r.bottom && !top?.skirt) body.push(cut.box(0, m.T(0.84), 1000, 400, 0, r.bottom.color)); }
    if (animal && !o.back && !r.top && r.animal?.belly) body.push(ink.oval(m.cx, m.T(0.62), m.half(m.T(0.6)) * 0.68, (y1 - y0) * 0.36, r.animal.belly));
    if (r.top && !o.back) { if (r.top.pattern) body.push(...patternOf(m, r.top.pattern, r.top.accent ?? "#f6c445", r.top.accent2)); body.push(...(top?.draw(m, r.top.color, r.top.accent ?? "#f6c445") ?? [])); }
  }
  if (m.bean) { for (const s of body.slice(1)) s.clip = m.bean; body.push({ d: `M900,${m.torso.y0 - 40}V1500H500Q${m.cx + m.half(m.torso.y1) * 0.62},${m.torso.y1 - 60} ${m.cx + m.half(m.torso.y0) * 0.66},${m.torso.y0 - 30}Z`, fill: OUTLINE, o: 0.13, clip: m.bean }, { d: m.bean, stroke: OUTLINE, w: OUTLINE_W }); }
  if (!o.back) body.push(...extra("body"), ...call(C.front, m)); over.push(...(o.back ? [] : extra("over")), ...(o.back ? [] : call(C.over, m)));
  nodes.push({ id: "body", parent: "root", pivot: hip, z: 3, shapes: body }, { id: "back", parent: "body", pivot: hip, z: o.back ? 6 : 0.5, shapes: back }, { id: "over", parent: "body", pivot: hip, z: 4.6, shapes: over });
  if (thing) {
    const g = r.faceBox ?? { x: 500, y: 760, s: 1 };
    nodes.push({ id: "face", parent: "body", pivot: [g.x, g.y], z: 5, shapes: o.back ? [] : face(g, { nose: false, ...fo }) });
  } else {
    const neck = [m.cx, m.torso.y0 + 6], hair = HAIR[r.hair?.style ?? "none"] ?? {}, hc = r.hair?.color ?? "#2a1b26", A = r.animal ?? {}, H1 = [], H2 = [], H0 = [];
    if (hair.back) H0.push(...hair.back(m, hc)); H0.push(...call(C.headBack, m));
    if (animal) { if (A.horns) H0.push(...HORNS[A.horns](m, A.hornColor ?? "#e8d9bd")); H0.push(...(EARS[A.ears ?? "none"] ?? EARS.none)(m, A.earColor ?? fur, A.inner ?? light(fur, 0.4))); }
    H1.push(C.head ? null : cut.path(riceHead(m), fur)); if (C.head) H1.push(...call(C.head, m));
    const shapes = H1.filter(Boolean), g = { x: m.cx, y: m.head.y, s: m.s };
    if (o.back) H2.push(...(r.hair && r.hair.style !== "none" ? [cut.oval(m.cx, m.head.y - 12, m.head.w / 2, m.head.h / 2 - 8, hc)] : []));
    else { if (animal) { const sn = SNOUTS[A.snout ?? "none"](m, A.snoutColor ?? light(fur, 0.35), A.noseColor ?? DARK); fo.mouthY ??= { wide: 104, muzzle: 104, beak: 92, bill: 96, pig: 96 }[A.snout] ?? 80; shapes.push(...sn); } }
    fo.nose = false; fo.lips ??= OUTLINE; const f = o.back ? [] : face(g, fo);
    if (hair.front) H2.push(...hair.front(m, hc));
    if (r.hat) H2.push(...HATS[r.hat.style](m, r.hat.color, r.hat.accent ?? dark(r.hat.color, 0.25)));
    if (!o.back) H2.push(...extra("head"));
    H2.push(...call(C.hat, m));
    nodes.push({ id: "headBack", parent: "head", pivot: neck, z: o.back ? 5.6 : 2, shapes: H0 }, { id: "head", parent: "body", pivot: neck, z: 5, shapes }, { id: "face", parent: "head", pivot: neck, z: 5.1, shapes: f }, { id: "headFront", parent: "head", pivot: neck, z: 5.2, shapes: H2 });
  }
  if (!r.noLimbs) nodes.push(...limbs(r, m));
  if (r.noArms) return { m, nodes: nodes.filter((n) => !/^(arm|fore|hand)/.test(n.id)) };
  return { m, nodes };
}

/** Joint angles for a pose: { id: { rot, dx, dy, z } }. t = 0..1 moves the idle and talk loops a little. */
export function joints(fig, p, t = 0) {
  const j = {}, { m } = fig, bob = Math.sin(t * 2 * Math.PI);
  j.body = { rot: (p.lean ?? 0) + (p.side ? 0 : bob * 0.7), dx: 0, dy: 0 };
  j.head = { rot: (p.head ?? 0) - bob * 1.4, dx: 0, dy: 0 };
  const L = p.legs ?? [[3, -3], [3, -3]];
  if (p.side) {
    j.legL = { rot: -L[0][0], dx: m.leg[0] * 0.62 }; j.shinL = { rot: L[0][1] }; j.legR = { rot: -L[1][0], dx: -m.leg[0] * 0.62, z: 0.6 }; j.shinR = { rot: L[1][1], z: 0.5 }; j.footR = { z: 0.7 };
    j.armL = { rot: -p.swing[0], dx: m.arm[0] * 0.55 }; j.foreL = { rot: -22 }; j.armR = { rot: -p.swing[1], dx: -m.arm[0] * 0.35, z: 0.8 }; j.foreR = { rot: -22, z: 0.82 }; j.handR = { z: 0.81 };
  } else {
    for (const [id, k, l] of [["L", 1, L[0]], ["R", -1, L[1]]]) {
      const a = p[id] ?? [9, -7]; j["leg" + id] = { rot: k * l[0] }; j["shin" + id] = { rot: k * l[1] };
      j["arm" + id] = { rot: k * (a[0] + bob * 1.5) }; j["fore" + id] = { rot: k * (a[1] + bob * (a[1] > 30 ? 5 : 1)) };
      if (a[2]) { j["arm" + id].z = 5.4; j["fore" + id].z = 5.5; j["hand" + id] = { z: 5.6 }; }
    }
  }
  // Keep the lowest foot on the floor.
  const w = worlds(fig, j); let low = -1e9;
  for (const n of fig.nodes) if (n.floor) low = Math.max(low, at(w[n.id], n.floor)[1]);
  if (low > -1e9) j.root = { rot: 0, dx: 0, dy: FLOOR - low };
  return j;
}
export function worlds(fig, j) {
  const by = Object.fromEntries(fig.nodes.map((n) => [n.id, n])), out = {};
  const go = (id) => { if (out[id]) return out[id]; const n = by[id], q = j[id] ?? {}; return (out[id] = mul(n.parent ? go(n.parent) : I, mul(move(q.dx ?? 0, q.dy ?? 0), turn(q.rot ?? 0, ...n.pivot)))); };
  for (const n of fig.nodes) go(n.id);
  return out;
}

/** Draw one picture as SVG text (no <svg> tag). opts: { pose: name | walk frame object, expr, open, mouth, look, t, prop } */
export function draw(r, o = {}) {
  const p = typeof o.pose === "object" ? o.pose : POSES[o.pose ?? "stand"], look = o.look ?? (p.side ? 1 : 0.35), fig = build(r, { ...o, look, back: p.back }), j = joints(fig, p, o.t ?? 0), w = worlds(fig, j);
  const items = fig.nodes.map((n) => ({ z: j[n.id]?.z ?? n.z, s: svgShapes(p.side && n.side ? n.side : n.shapes, w[n.id]) }));
  if (o.prop && p.prop) {
    const g = (id) => { const n = fig.nodes.find((q) => q.id === id); return n && at(w[id], n.grip); }, R = g("handR"), L = g("handL");
    if (R) { const c = p.prop === "both" ? [(R[0] + L[0]) / 2, (R[1] + L[1]) / 2] : R, k = o.prop.size ?? 0.5, [gx, gy] = o.prop.grip ?? [300, 300]; items.push({ z: p.prop === "both" ? 5.3 : 4.02, s: svgShapes(o.prop.draw({ cut, ink, light, dark, DARK }), mul(move(...c), mul(scale(k), move(-gx, -gy)))) }); }
  }
  return items.sort((a, b) => a.z - b.z).map((i) => i.s).join("");
}
export { FACES };
