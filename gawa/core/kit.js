// What goes into a pack, and helpers shared by the export script and the phone page. No Node or browser code here.
import { cut, ink, light, dark, DARK, svgShapes, svgDoc } from "./shapes.js";
import { MOUTHS } from "./face.js";
import { draw, WALK, walkAt, VIEW, build } from "./figure.js";

const T = { cut, ink, light, dark, DARK };
export const PLACE = { w: 1080, h: 1920 }, PROP = { w: 600, h: 600 };

/** Every picture of one character. `lite` marks the ones in the small pack. */
export function shots(r, prop) {
  const m = r.mood ?? "neutral", two = (name, o, lite) => [{ name: `${name}_closed`, o, lite }, { name: `${name}_open`, o: { ...o, open: true }, lite }];
  return [
    ...two("stand", { pose: "stand", expr: m }, true), ...two("talk", { pose: "talk", expr: m }, true), ...two("point", { pose: "point", expr: m }, true), ...two("hold", { pose: "hold", expr: m, prop }, true),
    ...two("think", { pose: "think", expr: "suspicious" }, true), ...two("shrug", { pose: "shrug", expr: "smug" }, true),
    ...two("happy", { pose: "stand", expr: "happy" }, true), ...two("angry", { pose: "hips", expr: "angry" }, true), ...two("shock", { pose: "scared", expr: "shock" }, true), ...two("sad", { pose: "stand", expr: "sad" }, true), ...two("cheer", { pose: "cheer", expr: "happy" }, true),
    ...WALK.map((w, i) => ({ name: `walk_${i + 1}`, o: { pose: w, expr: m }, lite: i % 2 === 0 })),
    { name: "blink", o: { pose: "stand", expr: "blink" } }, { name: "back", o: { pose: "back" } },
  ];
}
/** Loops: pictures as a function of time u from 0 to 1. */
export const LOOPS = {
  walk: { seconds: 1, frame: (r, u) => ({ pose: walkAt(u), expr: r.mood }) },
  talk: { seconds: 2, frame: (r, u) => ({ pose: "talk", expr: u > 0.9 && u < 0.96 ? "blink" : r.mood, t: u, open: [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 0][Math.floor(u * 16) % 16] === 1 }) },
  idle: { seconds: 2, frame: (r, u) => ({ pose: "stand", expr: u > 0.45 && u < 0.52 ? "blink" : r.mood, t: u }) },
};
/** Solid background for videos: the first key colour that is far from every colour the character wears. */
export function keyColor(r) {
  const used = new Set((draw(r, { pose: "stand" }) + draw(r, { pose: "back" })).match(/#[0-9a-f]{6}/gi)), rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const keys = ["#00d400", "#0040ff", "#ff00e0"], score = (k) => Math.min(...[...used].map((c) => Math.hypot(...rgb(c).map((v, i) => v - rgb(k)[i]))));
  return score(keys[0]) > 130 ? keys[0] : keys.reduce((a, b) => (score(b) > score(a) ? b : a));
}
export const figureSvg = (r, o = {}, { bg, width = VIEW.w } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" width="${width}" height="${Math.round((width * VIEW.h) / VIEW.w / 2) * 2}">${bg ? `<rect x="${VIEW.x}" y="${VIEW.y}" width="${VIEW.w}" height="${VIEW.h}" fill="${bg}"/>` : ""}${draw(r, o)}</svg>`;
export const placeSvg = (p) => svgDoc(PLACE.w, PLACE.h, svgShapes(p.draw(T)));
export const propSvg = (p) => svgDoc(PROP.w, PROP.h, svgShapes(p.draw(T)));
/** Loose parts in the rest pose, all on the same canvas, from back to front. The face has no mouth: the lip-sync mouths come last, on the same canvas. */
export function parts(r) {
  const svg = (s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" width="${VIEW.w}" height="${VIEW.h}">${svgShapes(s)}</svg>`;
  const body = build(r, { look: 0, mouth: "none" }).nodes.filter((n) => n.shapes.length).sort((a, b) => a.z - b.z).map((n, i) => ({ name: `${String(i + 1).padStart(2, "0")}_${n.id.replace(/([A-Z])/g, "_$1").toLowerCase()}`, svg: svg(n.shapes) }));
  return [...body, ...Object.keys(MOUTHS).map((k) => ({ name: `mouth_${k.toLowerCase()}`, svg: svg(build(r, { look: 0, mouth: k, only: "mouth" }).nodes.find((n) => n.id === "face").shapes) }))];
}

/** A plain zip with no compression (pictures are already small). files: [{ name, data: Uint8Array }] */
export function zip(files) {
  const table = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; }), crc = (d) => { let c = ~0; for (const b of d) c = table[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; };
  const enc = new TextEncoder(), out = [], dir = []; let at = 0;
  const head = (sig, f, extra) => { const b = new Uint8Array((sig === 0x04034b50 ? 30 : 46) + f.n.length), v = new DataView(b.buffer), c = sig === 0x02014b50 ? 2 : 0; v.setUint32(0, sig, true); if (c) v.setUint16(4, 20, true); v.setUint16(4 + c, 20, true); v.setUint16(6 + c, 0x800, true); v.setUint16(12 + c, 0x21, true); v.setUint32(14 + c, f.crc, true); v.setUint32(18 + c, f.data.length, true); v.setUint32(22 + c, f.data.length, true); v.setUint16(26 + c, f.n.length, true); if (c) v.setUint32(42, extra, true); b.set(f.n, b.length - f.n.length); return b; };
  for (const q of files) { const f = { ...q, n: enc.encode(q.name), crc: crc(q.data) }, h = head(0x04034b50, f); dir.push(head(0x02014b50, f, at)); out.push(h, f.data); at += h.length + f.data.length; }
  const size = dir.reduce((a, b) => a + b.length, 0), end = new Uint8Array(22), v = new DataView(end.buffer); v.setUint32(0, 0x06054b50, true); v.setUint16(8, files.length, true); v.setUint16(10, files.length, true); v.setUint32(12, size, true); v.setUint32(16, at, true);
  return [...out, ...dir, end];
}
