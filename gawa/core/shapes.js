// Every drawing in the packs is a list of these shapes. One shape = one path with a flat colour.
// Only paths and flat colours: no gradients, filters or images, because the same shapes also become the 3D model.
// `cut` is a solid piece with a thick black outline. `ink` is flat detail on top. A shape with `clip` (a path) shows only inside that path.
const f = (n) => +n.toFixed(1);
const oval = (x, y, rx, ry = rx) => `M${f(x - rx)},${f(y)}a${f(rx)},${f(ry)} 0 1 0 ${f(rx * 2)},0a${f(rx)},${f(ry)} 0 1 0 ${f(-rx * 2)},0Z`;
const box = (x, y, w, h, r = 0) => {
  r = Math.min(r, w / 2, h / 2);
  return r ? `M${f(x + r)},${f(y)}h${f(w - 2 * r)}a${f(r)},${f(r)} 0 0 1 ${f(r)},${f(r)}v${f(h - 2 * r)}a${f(r)},${f(r)} 0 0 1 ${f(-r)},${f(r)}h${f(2 * r - w)}a${f(r)},${f(r)} 0 0 1 ${f(-r)},${f(-r)}v${f(2 * r - h)}a${f(r)},${f(r)} 0 0 1 ${f(r)},${f(-r)}Z` : `M${f(x)},${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
};
const poly = (pts) => "M" + pts.map((p) => p.map(f).join(",")).join("L") + "Z";
const star = (x, y, r, n = 5, k = 0.45) => poly(Array.from({ length: n * 2 }, (_, i) => { const a = (i * Math.PI) / n - Math.PI / 2, q = i % 2 ? r * k : r; return [x + q * Math.cos(a), y + q * Math.sin(a)]; }));
const make = (paper) => ({
  path: (d, fill, o) => ({ d, fill, paper, ...(o ? { o } : {}) }),
  oval: (x, y, rx, ry, fill, o) => ({ d: oval(x, y, rx, ry), fill, paper, ...(o ? { o } : {}) }),
  box: (x, y, w, h, r, fill, o) => ({ d: box(x, y, w, h, r), fill, paper, ...(o ? { o } : {}) }),
  poly: (pts, fill, o) => ({ d: poly(pts), fill, paper, ...(o ? { o } : {}) }),
  star: (x, y, r, fill, n, k) => ({ d: star(x, y, r, n, k), fill, paper }),
});
export const cut = make(true);
export const ink = { ...make(false), line: (d, stroke, w = 8, o) => ({ d, stroke, w, ...(o ? { o } : {}) }) };

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Mix two colours. t = 0 gives a, t = 1 gives b. */
export const mix = (a, b, t) => "#" + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
export const light = (c, t = 0.25) => mix(c, "#ffffff", t);
export const dark = (c, t = 0.25) => mix(c, "#1b1020", t);
export const DARK = "#2a1b26", OUTLINE = "#17121c", OUTLINE_W = 13;

// 2D transforms as [a,b,c,d,e,f]
export const I = [1, 0, 0, 1, 0, 0];
export const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
export const move = (x, y) => [1, 0, 0, 1, x, y];
export const scale = (s, t = s) => [s, 0, 0, t, 0, 0];
export const turn = (deg, x = 0, y = 0) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [c, s, -s, c, x - c * x + s * y, y - s * x - c * y]; };
export const at = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];

// The id comes from the clip itself, so the same picture always gives the same text.
const idOf = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return "c" + h.toString(36); };
/** Shapes to SVG text under a transform. */
export function svgShapes(shapes, m = I) {
  const first = shapes.findIndex((s) => s.clip);
  if (first >= 0) {
    const { clip } = shapes[first], n = shapes.slice(first).findIndex((s) => s.clip !== clip), end = n < 0 ? shapes.length : first + n, by = `matrix(${m.map((v) => +v.toFixed(3)).join(" ")})`, id = idOf(clip + by);
    return svgShapes(shapes.slice(0, first), m) + `<clipPath id="${id}"><path d="${clip}" transform="${by}"/></clipPath><g clip-path="url(#${id})">${svgShapes(shapes.slice(first, end).map(({ clip: _, ...s }) => s), m)}</g>` + svgShapes(shapes.slice(end), m);
  }
  const T = (q) => `transform="matrix(${q.map((v) => +v.toFixed(3)).join(" ")})"`;
  return shapes.map((s) => {
    const o = s.o ? ` opacity="${s.o}"` : "";
    if (s.stroke) return `<path d="${s.d}" fill="none" stroke="${s.stroke}" stroke-width="${s.w}" stroke-linecap="round" stroke-linejoin="round"${o} ${T(m)}/>`;
    if (!s.paper) return `<path d="${s.d}" fill="${s.fill}"${o} ${T(m)}/>`;
    return `<path d="${s.d}" fill="${s.fill}" stroke="${OUTLINE}" stroke-width="${OUTLINE_W}" stroke-linejoin="round"${o} ${T(m)}/>`;
  }).join("");
}
export const svgDoc = (w, h, body, bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ""}${body}</svg>`;
