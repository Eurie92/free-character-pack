// Faces: brows, eyes and mouths. `g` is the face box { x, y, s } : centre and size (s = 1 for an adult head).
import { cut, ink, light, dark, DARK } from "./shapes.js";

// brow: [lift, tilt]; tilt above 0 is angry, below 0 is worried
export const FACES = {
  neutral: { brow: [4, 6], eye: "half", shut: "flat", open: "talk" },
  happy: { brow: [-12, -4], eye: "arc", shut: "smile", open: "grin" },
  sad: { brow: [-4, -18], eye: "half", shut: "frown", open: "wail" },
  angry: { brow: [12, 20], eye: "open", shut: "frown", open: "teeth" },
  shock: { brow: [-28, -6], eye: "wide", shut: "o", open: "bigO" },
  suspicious: { brow: [8, 8], eye: "half", shut: "side", open: "talk" },
  smug: { brow: [-6, 6], eye: "half", shut: "smirk", open: "grin" },
  panic: { brow: [-22, -20], eye: "wide", shut: "wavy", open: "teeth", sweat: true },
  blink: { brow: [0, 0], eye: "shut", shut: "flat", open: "talk" },
};
/** Mouth shapes for lip sync, named like the Rhubarb tool (A to F, and X for rest). */
export const MOUTHS = { A: "flat", B: "teeth", C: "talk", D: "bigO", E: "o", F: "pucker", X: "smile" };

function mouth(kind, x, y, s, lip) {
  const red = "#a5333f", tongue = "#e8737b", W = "#fffaf0", L = (d) => [ink.line(d, lip, 11 * s)];
  const P = (k) => (a) => k + a * s, X = P(x), Y = P(y);
  switch (kind) {
    case "none": return [];
    case "smile": return L(`M${X(-44)},${Y(-4)}Q${X(0)},${Y(34)} ${X(44)},${Y(-4)}`);
    case "frown": return L(`M${X(-38)},${Y(14)}Q${X(0)},${Y(-20)} ${X(38)},${Y(14)}`);
    case "smirk": return L(`M${X(-34)},${Y(8)}Q${X(10)},${Y(18)} ${X(44)},${Y(-14)}`);
    case "side": return L(`M${X(-30)},${Y(4)}Q${X(8)},${Y(-6)} ${X(38)},${Y(6)}`);
    case "wavy": return L(`M${X(-46)},${Y(4)}q${11 * s},${-18 * s} ${23 * s},0t${23 * s},0t${23 * s},0t${23 * s},0`);
    case "pucker": return [ink.oval(x, y, 13 * s, 15 * s, lip)];
    case "o": return [ink.oval(x, y + 4 * s, 20 * s, 24 * s, red)];
    case "talk": return [ink.path(`M${X(-36)},${Y(-10)}Q${X(0)},${Y(-20)} ${X(36)},${Y(-10)}Q${X(28)},${Y(34)} ${X(0)},${Y(34)}Q${X(-28)},${Y(34)} ${X(-36)},${Y(-10)}Z`, red), ink.oval(x, y + 22 * s, 17 * s, 9 * s, tongue)];
    case "grin": return [ink.path(`M${X(-54)},${Y(-14)}Q${X(0)},${Y(2)} ${X(54)},${Y(-14)}Q${X(44)},${Y(48)} ${X(0)},${Y(48)}Q${X(-44)},${Y(48)} ${X(-54)},${Y(-14)}Z`, red), ink.path(`M${X(-46)},${Y(-10)}Q${X(0)},${Y(5)} ${X(46)},${Y(-10)}L${X(40)},${Y(8)}Q${X(0)},${Y(19)} ${X(-40)},${Y(8)}Z`, W), ink.oval(x, y + 35 * s, 22 * s, 10 * s, tongue)];
    case "wail": return [ink.path(`M${X(-40)},${Y(34)}Q${X(-34)},${Y(-22)} ${X(0)},${Y(-22)}Q${X(34)},${Y(-22)} ${X(40)},${Y(34)}Q${X(0)},${Y(20)} ${X(-40)},${Y(34)}Z`, red)];
    case "bigO": return [ink.oval(x, y + 12 * s, 32 * s, 42 * s, red), ink.oval(x, y + 38 * s, 20 * s, 12 * s, tongue)];
    case "teeth": return [ink.box(x - 44 * s, y - 14 * s, 88 * s, 40 * s, 16 * s, red), ink.box(x - 37 * s, y - 8 * s, 74 * s, 28 * s, 10 * s, W), ink.line(`M${X(-34)},${Y(6)}H${X(34)}M${X(-12)},${Y(-6)}V${Y(18)}M${X(12)},${Y(-6)}V${Y(18)}`, "#d9cdbb", 4 * s)];
    default: return L(`M${X(-34)},${Y(2)}Q${X(0)},${Y(8)} ${X(34)},${Y(2)}`);
  }
}
function eye(kind, x, y, s, side, look, eyes) {
  const big = eyes === "big", X = x + look * 6 * s;
  if (kind === "shut") return [ink.line(`M${x - 24 * s},${y}q${24 * s},${14 * s} ${48 * s},0`, DARK, 9 * s)];
  if (kind === "arc") return [ink.line(`M${x - 24 * s},${y + 10 * s}q${24 * s},${-34 * s} ${48 * s},0`, DARK, 11 * s)];
  const ring = (rx, ry) => ink.line(`M${x - rx * s},${y}a${rx * s},${ry * s} 0 1 0 ${rx * 2 * s},0a${rx * s},${ry * s} 0 1 0 ${-rx * 2 * s},0Z`, DARK, 8 * s);
  if (kind === "wide") return [ink.oval(x, y, 35 * s, 39 * s, "#fffdf6"), ring(35, 39), ink.oval(X, y, 12 * s, 13 * s, DARK)];
  if (!big) return [ink.oval(x, y, 34 * s, 34 * s, "#fffdf6"), ring(34, 34), ink.oval(X + 4 * s, y + 7 * s, 13 * s, 15 * s, DARK)];
  return [ink.oval(x, y, 35 * s, 38 * s, "#fffdf6"), ring(35, 38), ink.oval(X, y + 2 * s, 19 * s, 22 * s, DARK), ink.oval(X - 6 * s, y - 7 * s, 6 * s, 7 * s, "#ffffff")];
}
/** opts: { expr, open, mouth, look, skin, brows, eyes, cheeks, lashes, freckles, mole, nose, beard, mustache, glasses, wrinkles, mouthY, eyeGap, noBrows } */
export function face(g, o) {
  const { x, y, s } = g, F = FACES[o.expr] ?? FACES.neutral, look = o.look ?? 0, fx = x + look * 24 * s, gap = (o.eyeGap ?? 62) * s;
  const skin = o.skin, line = dark(skin, 0.55), brow = o.brows ?? DARK, ey = y - 22 * s, my = y + (o.mouthY ?? 98) * s, out = [];
  if (o.only === "mouth") return mouth(MOUTHS[o.mouth] ?? o.mouth, fx, my, s, o.beard ? light(skin, 0.3) : o.lips ?? line);
  if (o.cheeks !== false) for (const k of [-1, 1]) out.push(ink.oval(fx + k * 98 * s, y + 46 * s, 27 * s, 18 * s, o.cheeks || "#e2705f", 0.42));
  if (o.freckles) for (const k of [-1, 1]) for (const [a, b] of [[74, 30], [92, 24], [84, 44]]) out.push(ink.oval(fx + k * a * s, y + b * s, 4 * s, 4 * s, line, 0.7));
  if (o.wrinkles) for (const k of [-1, 1]) out.push(ink.line(`M${fx + k * 104 * s},${ey - 6 * s}l${k * 16 * s},${-9 * s}M${fx + k * 104 * s},${ey + 10 * s}l${k * 17 * s},${4 * s}`, line, 5 * s, 0.7));
  for (const k of [-1, 1]) {
    out.push(...eye(F.eye === "half" ? "open" : F.eye, fx + k * gap, ey, s, k, look, o.eyes));
    if (F.eye === "half") out.push(ink.path(`M${fx + k * gap - 41 * s},${ey - 42 * s}h${82 * s}v${38 * s}h${-82 * s}Z`, skin), ink.line(`M${fx + k * gap - 40 * s},${ey - 4 * s}h${80 * s}`, DARK, 13 * s));
    if (o.lashes) out.push(ink.line(`M${fx + k * (gap + 20 * s)},${ey - 14 * s}l${k * 15 * s},${-12 * s}M${fx + k * (gap + 23 * s)},${ey - 2 * s}l${k * 17 * s},${-5 * s}`, DARK, 7 * s));
    if (!o.noBrows) {
      const [lift, tilt] = F.brow, by = ey - 54 * s + lift * s, bx = fx + k * gap, d = Math.tan((tilt * Math.PI) / 180) * 30 * s * k;
      out.push(ink.line(`M${bx - 30 * s},${by + (k > 0 ? 1 : -1) * Math.abs(d) * Math.sign(tilt || 1)}Q${bx},${by - 9 * s} ${bx + 30 * s},${by - (k > 0 ? 1 : -1) * Math.abs(d) * Math.sign(tilt || 1)}`, brow, (o.browW ?? 13) * s));
    }
  }
  if (o.nose !== false) out.push(ink.path(`M${fx - 18 * s},${y + 48 * s}q${(18 + look * 10) * s},${-46 * s} ${36 * s},0q${-18 * s},${15 * s} ${-36 * s},0Z`, dark(skin, 0.2)));
  if (o.beard) out.push(cut.path(`M${x - 150 * s},${y + 50 * s}Q${x - 120 * s},${y + 62 * s} ${x - 78 * s},${y + 64 * s}Q${x},${y + 40 * s} ${x + 78 * s},${y + 64 * s}Q${x + 120 * s},${y + 62 * s} ${x + 150 * s},${y + 50 * s}Q${x + 140 * s},${y + 196 * s} ${x},${y + 214 * s}Q${x - 140 * s},${y + 196 * s} ${x - 150 * s},${y + 50 * s}Z`, o.beard));
  out.push(...mouth(o.mouth ? MOUTHS[o.mouth] ?? o.mouth : o.open ? F.open : F.shut, fx, my, s, o.beard ? light(skin, 0.3) : o.lips ?? line));
  if (o.mustache) out.push(ink.path(`M${fx},${y + 62 * s}Q${fx + 34 * s},${y + 46 * s} ${fx + 70 * s},${y + 82 * s}Q${fx + 32 * s},${y + 88 * s} ${fx},${y + 78 * s}Q${fx - 32 * s},${y + 88 * s} ${fx - 70 * s},${y + 82 * s}Q${fx - 34 * s},${y + 46 * s} ${fx},${y + 62 * s}Z`, o.mustache));
  if (o.mole) out.push(ink.oval(fx + 56 * s, my - 14 * s, 7 * s, 7 * s, line));
  if (o.glasses) { const c = o.glasses === true ? DARK : o.glasses; for (const k of [-1, 1]) out.push(ink.oval(fx + k * gap, ey, 48 * s, 46 * s, "#ffffff", 0.22), ink.line(`M${fx + k * gap - 48 * s},${ey}a${48 * s},${46 * s} 0 1 0 ${96 * s},0a${48 * s},${46 * s} 0 1 0 ${-96 * s},0`, c, 8 * s)); out.push(ink.line(`M${fx - gap + 48 * s},${ey}H${fx + gap - 48 * s}M${fx - gap - 48 * s},${ey}l${-34 * s},${-8 * s}M${fx + gap + 48 * s},${ey}l${34 * s},${-8 * s}`, c, 8 * s)); }
  if (o.shades) out.push(ink.path(`M${fx - gap - 50 * s},${ey - 30 * s}H${fx + gap + 50 * s}q${2 * s},${66 * s} ${-48 * s},${66 * s}q${-44 * s},0 ${-54 * s},${-44 * s}h${-20 * s}q${-10 * s},${44 * s} ${-54 * s},${44 * s}q${-50 * s},0 ${-48 * s},${-66 * s}Z`, DARK), ink.line(`M${fx - gap - 24 * s},${ey - 12 * s}l${-10 * s},${22 * s}M${fx + gap - 24 * s},${ey - 12 * s}l${-10 * s},${22 * s}`, "#ffffff", 6 * s, 0.5));
  if (F.sweat) out.push(ink.path(`M${x + 128 * s},${y - 96 * s}q${26 * s},${36 * s} 0,${46 * s}q${-26 * s},${-10 * s} 0,${-46 * s}Z`, "#8fd3ee"));
  return out;
}
