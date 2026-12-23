// What a member may change on a character, and how those changes become a recipe the engine can draw. No page code here.
// A "look" holds only the changes. It is laid over the original recipe, so anything the page does not know about stays.
import { BUILDS, FACES, build, draw } from "../core/figure.js";
import { HAIR, HATS, TOPS, EXTRAS, PATTERN_NAMES } from "../core/wardrobe.js";
import { light, DARK, OUTLINE } from "../core/shapes.js";

export const HEX = /^#[0-9a-f]{6}$/i;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), pick = (a) => a[Math.floor(Math.random() * a.length)];

/** Page words for the engine names. A style without a word here still shows, under its own name. */
const WORDS = {
  build: { adult: "Karaniwan", tall: "Matangkad", wide: "Malapad", elder: "Matanda", kid: "Bata", tiny: "Bulilit" },
  hair: { none: "Wala", short: "Maikli", buzz: "Semi-kalbo", side: "Hati sa gilid", spiky: "Tusok-tusok", curly: "Kulot", afro: "Afro", bob: "Bob", long: "Mahaba", wavy: "Alon-alon", bun: "Bun", lowbun: "Mababang bun", topknot: "Topknot", ponytail: "Ponytail", pigtails: "Pigtails", braid: "Tirintas", balding: "Panot", combover: "Combover", mohawk: "Mohawk", fringe: "May bangs" },
  hat: { none: "Wala", cap: "Cap", beanie: "Bonnet", bucket: "Bucket hat", straw: "Straw hat", salakot: "Salakot", chef: "Pang-chef", hairnet: "Hairnet", helmet: "Helmet", hardhat: "Hard hat", bandana: "Bandana", headband: "Headband", headset: "Headset", beret: "Beret", crown: "Korona", fedora: "Fedora", party: "Party hat" },
  top: { none: "Wala", tee: "T-shirt", sando: "Sando", polo: "Polo shirt", buttonup: "Polo", longsleeve: "Long sleeves", blouse: "Blouse", barong: "Barong", hoodie: "Hoodie", jacket: "Jacket", blazer: "Blazer", vest: "Vest", apron: "Apron", overalls: "Jumper", duster: "Duster", dress: "Bestida", terno: "Terno", coat: "Coat" },
  pattern: { none: "Plain", stripes: "Pahiga", vstripes: "Patayo", dots: "Tuldok", flowers: "Bulaklak", zigzag: "Zigzag", jeepney: "Jeepney", heart: "Puso", star: "Bituin", bolt: "Kidlat" },
  bottom: { none: "Wala", pants: "Pantalon", shorts: "Shorts", skirt: "Palda" },
  shoes: { shoes: "Sapatos", tsinelas: "Tsinelas", boots: "Bota", none: "Nakayapak", claws: "Kuko" },
  mood: { neutral: "Kalma", happy: "Masaya", sad: "Malungkot", angry: "Galit", shock: "Gulat", suspicious: "Duda", smug: "Mayabang", panic: "Taranta", blink: "Pikit" },
  extras: { id: "ID", scarf: "Scarf", towel: "Bimpo", tape: "Medida", necklace: "Kwintas", bow: "Bow tie", tie: "Kurbata", belt: "Sinturon", pouch: "Belt bag", frontpack: "Bag sa harap", backpack: "Backpack", cape: "Kapa", wings: "Pakpak", pencil: "Lapis", pens: "Mga ballpen", flower: "Bulaklak", ribbon: "Ribbon", earrings: "Hikaw", mask: "Face mask", curlers: "Curlers" },
  face: { eyes: "Malaking mata", glasses: "Salamin", shades: "Shades", lashes: "Pilik-mata", lips: "Lipstick", freckles: "Pekas", mole: "Nunal", beard: "Balbas", mustache: "Bigote", wrinkles: "Kulubot" },
};
export const word = (kind, id) => WORDS[kind]?.[id] ?? id[0].toUpperCase() + id.slice(1);
export const POSE_WORDS = { stand: "Tayo", talk: "Kwento", point: "Turo", hips: "Pamewang", wave: "Kaway", think: "Isip", shrug: "Ewan", cheer: "Yehey", scared: "Takot", hold: "May hawak", carry: "Buhat", back: "Talikod" };

export const COLOURS = {
  skin: ["#fffdf6", "#e3b083", "#c98c5f", "#b97a4e", "#a86b45", "#8f5a3a", "#744530", "#5a3425"],
  hair: ["#2a1b26", "#4a2f2a", "#7a4a2c", "#a8562f", "#6b6470", "#d9d2c8", "#d9a441", "#c2457a"],
  cloth: ["#d8483f", "#e2705f", "#f2a541", "#f6c445", "#8fae4f", "#2f7d5b", "#4aa7a0", "#3f7fd1", "#3b4766", "#7d3b6d", "#d96a9b", "#a86b45", "#f3ead8", "#2a1b26"],
  fur: ["#a86b45", "#7a4a2c", "#d9a066", "#f0dcc0", "#8b8792", "#4a4652", "#f2a541", "#e58f8f", "#8fae4f", "#5f9ed1"],
};
/** Top, second colour, bottom, shoes: sets that look good together, for the random mix. */
const MIXES = [["#d8483f", "#f6c445", "#3b4766", "#f3ead8"], ["#4aa7a0", "#f3ead8", "#7d3b6d", "#2a1b26"], ["#f6c445", "#d8483f", "#2f7d5b", "#a86b45"], ["#3f7fd1", "#f6c445", "#3b4766", "#d8483f"], ["#7d3b6d", "#f2a541", "#2a1b26", "#f3ead8"], ["#d96a9b", "#fffaf0", "#3f7fd1", "#f3ead8"], ["#2f7d5b", "#f6c445", "#a86b45", "#4a2f2a"], ["#f2a541", "#7d3b6d", "#3b4766", "#f3ead8"], ["#e2705f", "#ffe3b8", "#4aa7a0", "#a86b45"], ["#8fae4f", "#f3ead8", "#4a2f2a", "#d8483f"], ["#f3ead8", "#d8483f", "#3f7fd1", "#2a1b26"], ["#3b4766", "#e2705f", "#d9a066", "#f3ead8"]];

const FACE_KEYS = Object.keys(WORDS.face), FACE_COLOUR = { glasses: DARK, lips: "#c2455a", beard: null, mustache: null };
export const kindOf = (b) => b.kind ?? "person";
export const faceKeys = (b) => (kindOf(b) === "person" ? FACE_KEYS : FACE_KEYS.filter((k) => !["beard", "mustache", "wrinkles"].includes(k)));
export const faceOn = (r, k) => (k === "eyes" ? r.face?.eyes === "big" : Boolean(r.face?.[k]));
export const onHead = (style) => EXTRAS[style]?.on === "head";
export const onBack = (style) => EXTRAS[style]?.on === "back";
export const OPTIONS = {
  build: () => Object.keys(BUILDS), hair: () => Object.keys(HAIR), hat: () => ["none", ...Object.keys(HATS)],
  top: (b) => [...(kindOf(b) === "animal" ? ["none"] : []), ...Object.keys(TOPS)], pattern: () => ["none", ...PATTERN_NAMES],
  bottom: (b) => [...(kindOf(b) === "animal" ? ["none"] : []), "pants", "shorts", "skirt"],
  shoes: (b) => ["shoes", "tsinelas", "boots", "none", ...(b.shoes?.style === "claws" ? ["claws"] : [])],
  mood: () => Object.keys(FACES).filter((k) => k !== "blink"),
  // A thing has no head or neck to hang most extras on. The ones worn behind always fit.
  extras: (b) => Object.keys(EXTRAS).filter((k) => kindOf(b) !== "thing" || EXTRAS[k].on === "back"),
};
export const extrasOf = (r) => (r.extras ?? []).map((e) => (typeof e === "string" ? { style: e } : e));

const ENUMS = ["build", "hair", "hat", "top", "pattern", "bottom", "shoes", "mood"], TINTS = ["skin", "belly", "main", "limb", "gloves", "hairColor", "hatColor", "hatAccent", "topColor", "topAccent", "bottomColor", "shoesColor"];
/** Saved data can be old or edited by hand. Only known names and real colours get through. */
export function cleanLook(b, q) {
  const L = {}; if (!q || typeof q !== "object") return L;
  for (const k of ENUMS) if (OPTIONS[k](b).includes(q[k])) L[k] = q[k];
  for (const k of TINTS) if (typeof q[k] === "string" && HEX.test(q[k])) L[k] = q[k];
  if (q.face && typeof q.face === "object") {
    L.face = {};
    for (const k of FACE_KEYS) { const v = q.face[k]; if (typeof v === "boolean" || (k in FACE_COLOUR && typeof v === "string" && HEX.test(v))) L.face[k] = v; }
  }
  const known = [...extrasOf(b).map((e) => e.style), ...OPTIONS.extras(b)], tint = (e, k) => (typeof e[k] === "string" && HEX.test(e[k]) ? { [k]: e[k] } : {});
  if (Array.isArray(q.extras)) L.extras = q.extras.filter((e) => e && known.includes(e.style)).map((e) => ({ style: e.style, ...tint(e, "color"), ...tint(e, "accent") }));
  return L;
}

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), far = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
/** The main colour of a thing: the colour its own drawing is mostly made of. */
export function mainOf(b) {
  const body = build(b, {}).nodes.find((n) => n.id === "body").shapes.filter((s) => s.paper && HEX.test(s.fill));
  return body.some((s) => s.fill === b.skin) ? b.skin : body[0]?.fill ?? b.skin ?? "#a86b45";
}
/** Moves the main colour and its near shades together, and leaves the other colours alone. */
function shifter(from, to) {
  const d = rgb(to).map((v, i) => v - rgb(from)[i]), hex = (v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0");
  return (c) => (HEX.test(c ?? "") && far(c, from) < 100 ? "#" + rgb(c).map((v, i) => hex(v + d[i])).join("") : c);
}

/** Original recipe + changes = the recipe to draw. */
export function toRecipe(b, L, name) {
  const r = { ...b, name: name?.trim() || b.name }, face = { ...b.face }, person = kindOf(b) === "person";
  for (const k of ["build", "skin", "mood", "gloves"]) if (L[k]) r[k] = L[k];
  if (L.belly) r.animal = { ...b.animal, belly: L.belly };
  if (L.limb) { r.limbColor = L.limb; }
  if (L.main && kindOf(b) === "thing") {
    const to = shifter(mainOf(b), L.main), tint = (s) => ({ ...s, ...(s.fill ? { fill: to(s.fill) } : {}), ...(s.stroke ? { stroke: to(s.stroke) } : {}) });
    r.skin = to(b.skin); if (face.skin) face.skin = to(face.skin);
    r.custom = Object.fromEntries(Object.entries(b.custom ?? {}).map(([k, fn]) => [k, (m, t) => fn(m, t).map(tint)]));
  }
  if (L.hair || L.hairColor) {
    r.hair = { ...b.hair, style: L.hair ?? b.hair?.style ?? "none", color: L.hairColor ?? b.hair?.color ?? DARK };
    for (const k of ["beard", "mustache", "brows"]) if (face[k] && face[k] === b.hair?.color) face[k] = r.hair.color;
  }
  const garment = (key, start) => {
    const style = L[key] ?? b[key]?.style ?? (key === "shoes" ? "shoes" : undefined);
    if (!style || (style === "none" && key !== "shoes")) { if (L[key] === "none") delete r[key]; return; }
    if (!L[key] && !L[key + "Color"] && !L[key + "Accent"] && !(key === "top" && L.pattern)) return;
    r[key] = { ...start, ...b[key], style };
    if (L[key + "Color"]) r[key].color = L[key + "Color"];
    if (L[key + "Accent"]) r[key].accent = L[key + "Accent"];
  };
  garment("hat", { color: "#d8483f", accent: "#f6c445" }); garment("top", { color: "#4aa7a0", accent: "#f3ead8" });
  garment("bottom", { color: "#3b4766" }); garment("shoes", { color: "#5b3a2e" });
  if (r.top && L.pattern) r.top.pattern = L.pattern === "none" ? undefined : L.pattern;
  // A dress replaces the bottom, and a shirt needs something below it. The member's choice stays in the look and comes back.
  if (r.top !== b.top || r.bottom !== b.bottom) {
    const ownPair = wearsDress(b) && b.bottom && !L.bottom;
    if (wearsDress(r)) { if (!ownPair) delete r.bottom; } else if (!r.bottom && person) r.bottom = { style: "pants", color: L.bottomColor ?? "#3b4766" };
  }
  for (const [k, v] of Object.entries(L.face ?? {})) {
    if (k === "eyes") face.eyes = v ? "big" : undefined;
    else face[k] = v === true && k in FACE_COLOUR ? FACE_COLOUR[k] ?? r.hair?.color ?? DARK : v;
  }
  r.face = face; if (L.extras) r.extras = L.extras;
  return r;
}
export const wearsDress = (r) => Boolean(TOPS[r.top?.style]?.skirt);

/** The five things that make it theirs. */
export const MINE = { head: "ulo o buhok", clothes: "damit", colour: "pangunahing kulay", name: "pangalan", phrase: "linya" };
export function changed(b, r, phrase) {
  const ex = (q, head) => extrasOf(q).filter((e) => onHead(e.style) === head), face = (q) => FACE_KEYS.map((k) => faceOn(q, k) && q.face[k]);
  const head = (q) => [q.hair, q.hat, face(q), ex(q, true)], clothes = (q) => [q.top?.style, q.top?.pattern, q.top?.accent, q.bottom, q.shoes, q.gloves, ex(q, false)];
  const colour = (q) => (kindOf(b) === "person" ? q.top?.color : kindOf(b) === "animal" ? [q.skin, q.top?.color] : [mainOf(q), q.limbColor]);
  return { head: !same(head(b), head(r)), clothes: !same(clothes(b), clothes(r)), colour: !same(colour(b), colour(r)), name: r.name !== b.name, phrase: Boolean(phrase.trim()) };
}

/** A random look from sets of colours that go together. The character's own drawings, name and line are not touched. */
export function mix(b) {
  const [top, accent, bottom, shoes] = pick(MIXES), kind = kindOf(b), L = { shoesColor: shoes }, some = (p) => Math.random() < p, own = extrasOf(b);
  const extra = (list) => { const left = list.filter((s) => !own.some((e) => e.style === s)); if (left.length) L.extras = [...own, { style: pick(left), color: accent, accent: top }]; };
  if (kind === "thing") {
    // Face lines are dark, so the body must be light enough to show them.
    const main = pick([top, accent, bottom].filter((c) => rgb(c)[0] * 0.3 + rgb(c)[1] * 0.59 + rgb(c)[2] * 0.11 > 115));
    Object.assign(L, { main, shoes: pick(["shoes", "tsinelas", "boots"]), face: { [pick(["eyes", "glasses", "lashes", "freckles"])]: true } });
    if (some(0.3)) extra(["cape", "backpack"]); return L;
  }
  const tops = ["tee", "polo", "buttonup", "longsleeve", "blouse", "hoodie", "jacket", "blazer", "vest", "apron", "overalls"], hats = ["cap", "beanie", "bucket", "straw", "bandana", "headband", "beret", "headset"];
  Object.assign(L, { top: pick(wearsDress(b) ? [...tops, "dress", "duster"] : tops), topColor: top, topAccent: accent, bottomColor: bottom, bottom: pick(b.bottom?.style === "skirt" ? ["skirt", "pants"] : ["pants", "pants", "shorts"]), shoes: pick(["shoes", "shoes", "tsinelas", "boots"]) });
  L.pattern = ["tee", "hoodie", "buttonup", "longsleeve"].includes(L.top) && some(0.6) ? pick(["stripes", "dots", "flowers", "zigzag", "star", "bolt", "heart"]) : "none";
  if (kind === "person") {
    L.hair = pick(OPTIONS.hair().filter((k) => !["none", "balding", "combover", "mohawk"].includes(k)));
    L.hairColor = pick(some(0.85) ? COLOURS.hair.slice(0, 4) : COLOURS.hair);
  }
  if ((!b.custom?.hat || b.hat) && some(0.35)) Object.assign(L, { hat: pick(hats), hatColor: accent, hatAccent: top });
  if (some(0.5)) L.face = { [pick(["eyes", "glasses", "freckles", "mole"])]: true };
  if (some(0.35)) extra(["scarf", "towel", "pouch", "backpack"]);
  return L;
}

// Text for an AI chat. English, because picture tools follow it best.
const NAMES = { black: "#1c1518", "dark plum": "#2a1b26", "dark brown": "#4a2f2a", brown: "#7a4a2c", "warm brown": "#a86b45", tan: "#d9a066", beige: "#e8cfa6", cream: "#f3ead8", white: "#ffffff", "light gray": "#cfcac4", gray: "#8b8792", "dark gray": "#4a4652", red: "#d8483f", maroon: "#7e2733", coral: "#e2705f", orange: "#f2a541", "burnt orange": "#c0652a", yellow: "#f6c445", "light green": "#a9cc84", "olive green": "#8fae4f", green: "#3c9a5f", "dark green": "#2f5d46", teal: "#4aa7a0", "sky blue": "#8fd3ee", blue: "#3f7fd1", "navy blue": "#3b4766", purple: "#7d3b6d", lavender: "#b79ad6", pink: "#e58fb0", magenta: "#c2457a" };
const near = (c) => Object.keys(NAMES).reduce((a, k) => (far(NAMES[k], c) < far(NAMES[a], c) ? k : a), "black");
const EN = {
  build: { adult: "average adult build", tall: "tall and slim", wide: "short and wide", elder: "small older adult", kid: "child-sized", tiny: "very small, toddler-sized" },
  hair: { none: "bald", short: "short hair", buzz: "a buzz cut", side: "short side-parted hair", spiky: "short spiky hair", curly: "short curly hair", afro: "a big round afro", bob: "a chin-length bob", long: "long straight hair", wavy: "long wavy hair", bun: "hair in a high bun", lowbun: "hair in a low side bun", topknot: "a topknot", ponytail: "a ponytail", pigtails: "pigtails", braid: "a side braid", balding: "a bald top with hair at the sides", combover: "a thin combover", mohawk: "a mohawk", fringe: "a bob with straight bangs" },
  top: { tee: "T-shirt", sando: "sleeveless undershirt", polo: "polo shirt", buttonup: "short-sleeved button-up shirt", longsleeve: "long-sleeved button-up shirt", vest: "vest over a shirt", apron: "apron over a shirt", overalls: "overalls over a shirt", duster: "loose flowered house dress", terno: "terno dress with puffed sleeves" },
  hat: { bucket: "bucket hat", straw: "wide straw hat", salakot: "salakot (wide cone-shaped hat)", chef: "chef hat", hardhat: "hard hat", party: "party hat" },
  pattern: { stripes: "horizontal stripes", vstripes: "vertical stripes", dots: "polka dots", flowers: "small flowers", zigzag: "zigzag lines", jeepney: "a star between two bands", heart: "one big heart", star: "one big star", bolt: "one lightning bolt" },
  shoes: { tsinelas: "flip-flops", claws: "clawed feet" },
  extras: { id: "ID lanyard", towel: "small towel on one shoulder", tape: "measuring tape around the neck", bow: "bow tie", tie: "necktie", pouch: "belt bag", frontpack: "backpack worn on the front", pencil: "pencil behind the ear", pens: "pens stuck in the hair", flower: "flower in the hair", mask: "face mask", curlers: "hair curlers" },
  face: { eyes: "big round eyes", glasses: "round glasses", shades: "dark sunglasses", lashes: "long lashes", lips: "lipstick", mole: "a small mole near the mouth", beard: "a full beard", mustache: "a mustache", wrinkles: "wrinkles beside the eyes" },
};
const en = (k, id) => EN[k]?.[id] ?? id, list = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`), tone = (c) => `${near(c)} (${c})`;
function facts(b, r) {
  const kind = kindOf(b), out = [], body = en("build", r.build ?? "adult"), A = r.animal ?? {};
  if (kind === "person") out.push(["Body", `${body}, ${r.skin === "#fffdf6" ? "plain white face" : `brown face ${tone(r.skin)}`}`], ["Hair", (r.hair?.style ?? "none") === "none" ? "bald" : `${en("hair", r.hair.style)}, ${tone(r.hair.color ?? DARK)}`]);
  else if (kind === "animal") {
    const has = [["ears", "ears"], ["horns", "horns"], ["snout", "snout"], ["tail", "tail"]].filter(([k]) => A[k] && A[k] !== "none").map(([k, w]) => (A[k] === "beak" || A[k] === "bill" ? `a ${A[k]}` : `${A[k]} ${w}`));
    out.push(["Body", `an animal standing on two legs, ${body}, ${tone(r.skin)}${has.length ? `, with ${list(has)}` : ""}`]);
  } else out.push(["Body", `a living object with a face${r.noLimbs ? "" : r.noArms ? " and legs" : ", arms and legs"}, mainly ${tone(mainOf(r))}`]);
  if (r.hat) out.push(["Hat", `${en("hat", r.hat.style)}, ${tone(r.hat.color)}`]);
  if (r.top) out.push(["Top", `${en("top", r.top.style)}, ${tone(r.top.color)}${r.top.accent ? `, details in ${tone(r.top.accent)}` : ""}${r.top.pattern ? `, printed with ${en("pattern", r.top.pattern)}` : ""}`]);
  if (r.bottom) out.push(["Bottom", `${r.bottom.style ?? "pants"}, ${tone(r.bottom.color ?? "#3f5673")}`]);
  if (!r.noLimbs && r.hands !== "hoof") { const s = r.shoes ?? {}, k = s.style ?? "shoes"; out.push(["Feet", k === "none" ? "bare feet" : `${en("shoes", k)}, ${tone(s.color ?? "#5b3a2e")}`]); }
  const f = FACE_KEYS.filter((k) => faceOn(r, k)).map((k) => en("face", k)); if (f.length) out.push(["Face", list(f)]);
  const e = extrasOf(r).map((q) => `${q.color ? `${near(q.color)} ` : ""}${en("extras", q.style)}`); if (e.length) out.push(["Extras", list(e)]);
  return out;
}
export const recipeText = (b, r, phrase) => [`Name: ${r.name}`, ...(phrase.trim() ? [`Catchphrase: ${phrase.trim()}`] : []), ...facts(b, r).map(([k, v]) => `${k}: ${v}`), `Usual mood: ${r.mood ?? "neutral"}`, `Based on: ${b.name} (${b.id})`].join("\n");
export function describe(b, r, phrase) {
  return [`Character: "${r.name}". Use exactly this character in every script and picture. Do not change the clothes, colours or face.`,
    "Style: flat 2D stick figure cartoon. Big rice-grain head, small bean-shaped body, thin black stick arms and legs, thick black outline, solid colours, bored half-closed eyes, no shadow, full body.",
    ...facts(b, r).map(([k, v]) => `${k}: ${v}.`), `Usual mood: ${r.mood ?? "neutral"}.`,
    ...(phrase.trim() ? [`Catchphrase (keep it in Tagalog as written): "${phrase.trim()}"`] : []),
    ...(b.custom ? ["The character also has small drawn details that are not listed here. Follow the attached picture for those."] : [])].join("\n");
}
export { draw, light, OUTLINE };
