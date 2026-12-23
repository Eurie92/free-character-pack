// The page itself. Text always goes in as text, never as HTML. The only markup set directly is the drawing, made from checked colours and names.
import { POSES, FACES, measure, walkAt } from "../core/figure.js";
import { LOOPS, PLACE, PROP, keyColor, placeSvg, propSvg } from "../core/kit.js";
import { COLOURS, HEX, MINE, OPTIONS, OUTLINE, POSE_WORDS, changed, cleanLook, describe, draw, extrasOf, faceKeys, faceOn, kindOf, light, mainOf, mix, onBack, onHead, recipeText, toRecipe, wearsDress, word } from "./look.js";
import { canShare, download, loopFile, poseFile, share, svgFile, svgUrl, zipFile } from "./save.js";

const $ = (id) => document.getElementById(id), KEY = "gawa-ng-karakter:1", sheet = $("sheet"), figure = $("figure"), drawing = figure.firstElementChild, calm = matchMedia("(prefers-reduced-motion: reduce)");
function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) { if (k === "c") n.style.setProperty("--c", v); else if (/^(aria|data)-|^role$/.test(k)) n.setAttribute(k, v); else n[k] = v; }
  n.append(...kids.filter((q) => q != null)); return n;
}
const btn = (className, text, onclick, more = {}) => el("button", { type: "button", className, onclick, ...more }, text);
const block = (title, ...kids) => el("section", { className: "block" }, el("h3", { textContent: title }), ...kids);
const small = (text) => el("p", { className: "small", textContent: text });

// ---- What is chosen, and what this device remembers ----
const read = () => { try { const q = JSON.parse(localStorage.getItem(KEY)); return q && typeof q === "object" ? q : {}; } catch { return {}; } };
const kept = read(), saved = { pack: kept.pack, id: kept.id, tab: kept.tab, mine: kept.mine && typeof kept.mine === "object" ? kept.mine : {} };
let packs = [], pack, base, me, recipe, bg = null, pose = "stand", mood = null, prop = null, talking = false, walking = false, part = "name", undo = [], told = false;
let live = []; // functions that bring the controls on screen up to date
const watch = (f) => { live.push(f); f(); }, refresh = () => { for (const f of live) f(); };
const loaded = new Map(), str = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");
function remember() {
  saved.pack = pack.slug; saved.id = base.id; saved.mine[`${pack.slug}/${base.id}`] = me;
  try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { if (!told) { told = true; say("Hindi matatandaan ng browser na ito ang gawa mo. I-save muna ang files bago isara ang page."); } }
}
function loadPack(slug) {
  if (!loaded.has(slug)) loaded.set(slug, import(`../packs/${slug}.js`).then((m) => m.default).catch((e) => { loaded.delete(slug); throw e; }));
  return loaded.get(slug);
}
function choose(p, id) {
  pack = p; base = p.cast.find((r) => r.id === id) ?? p.cast[0];
  const q = saved.mine[`${pack.slug}/${base.id}`] ?? {}; me = { name: str(q.name, 24), phrase: str(q.phrase, 80), look: cleanLook(base, q.look) };
  undo = []; prop = pack.props?.[0] ?? null; mood = null; bg = null; if (!groups().some(([k]) => k === part)) part = "name";
  $("stage").style.background = light(HEX.test(pack.color) ? pack.color : "#f7c04a", 0.22); commit();
}
/** Every change ends here: new recipe, new drawing, controls brought up to date, choice remembered. */
function commit() { recipe = toRecipe(base, me.look, me.name); remember(); frameStage(); paint(); meter(); refresh(); }
function wear(look) { undo.push(structuredClone(me.look)); if (undo.length > 30) undo.shift(); me.look = look; commit(); }
const change = (patch) => wear({ ...me.look, ...patch });

// ---- The stage ----
const expr = () => mood ?? recipe.mood ?? "neutral";
const still = () => ({ pose, expr: expr(), prop: prop ?? undefined });
function moment() {
  const o = still(), s = performance.now() / 1000; if (!talking && !walking) return o;
  if (calm.matches) return { ...o, ...(walking ? { pose: walkAt(0.1) } : {}), open: talking };
  const u = (s / LOOPS.talk.seconds) % 1, t = LOOPS.talk.frame(recipe, u);
  if (walking) o.pose = walkAt(s % 1); else o.t = u;
  if (talking) { o.open = t.open; if (t.expr === "blink") o.expr = "blink"; }
  return o;
}
const paint = () => { drawing.innerHTML = draw(recipe, moment()); };
/** Zooms so the character fills the stage, but keeps a small character smaller than a big one. */
function frameStage() {
  drawing.innerHTML = draw(recipe, { pose: "stand" }) + (walking ? "" : draw(recipe, still()));
  const b = drawing.getBBox(), top = Math.min(b.y - 20, 385), half = Math.max(430, 500 - b.x, b.x + b.width - 500);
  figure.setAttribute("viewBox", `${500 - half} ${top} ${2 * half} ${1535 - top}`); figure.setAttribute("aria-label", `${recipe.name}, ${pack.name}`);
}
let timer;
function play() { clearTimeout(timer); if (!recipe) return; paint(); if ((talking || walking) && !calm.matches && !document.hidden) timer = setTimeout(play, 83); }
document.addEventListener("visibilitychange", play); calm.addEventListener("change", play);
function toggle(which) {
  if (!recipe) return; if (which === "talk") talking = !talking; else walking = !walking;
  $("talk").setAttribute("aria-pressed", talking); $("walk").setAttribute("aria-pressed", walking);
  if (calm.matches && (talking || walking)) say("Naka-off ang galaw sa settings ng device mo, kaya hindi siya gumagalaw dito. Gagalaw pa rin siya sa MP4.");
  frameStage(); play();
}
$("talk").onclick = () => toggle("talk"); $("walk").onclick = () => toggle("walk");
const missing = () => { const c = changed(base, recipe, me.phrase); return Object.keys(MINE).filter((k) => !c[k]); };
function meter() { const n = 5 - missing().length; $("count").textContent = `${n} sa 5 ang napalitan`; [...$("meter").querySelectorAll("i")].forEach((b, i) => b.classList.toggle("on", i < n)); }
function missingLine() {
  const p = small("");
  watch(() => { const m = missing().map((k) => MINE[k]); p.textContent = m.length ? `Hindi pa napapalitan: ${m.join(", ")}.` : "Napalitan na lahat. Sa iyo na ang karakter na ito."; });
  return p;
}

// ---- Small pictures. Drawn a few at a time so a slow phone stays quick to the touch. ----
const waiting = new Map(); let drawingNow = false;
function later(img, svg) { waiting.set(img, svg); if (!drawingNow) { drawingNow = true; setTimeout(drain, 30); } }
function drain() {
  const end = performance.now() + 8;
  for (const [img, svg] of waiting) { waiting.delete(img); if (img.isConnected) img.src = svgUrl(svg()); if (performance.now() > end) break; }
  if (waiting.size) setTimeout(drain, 16); else drawingNow = false;
}
function crop(r, how) {
  const m = measure(r), h = m.head, box = (a, b, k) => [500 - (b - a) * k, a, (b - a) * k * 2, b - a];
  if (how === "head" && kindOf(r) === "thing") { const f = r.faceBox ?? { x: 500, y: 760 }; return [f.x - 200, f.y - 180, 400, 360]; }
  if (how === "head") return [500 - h.h * 0.98, h.y - h.h * 1.06, h.h * 1.96, h.h * 1.8];
  if (how === "body") return box(m.torso.y0 - 50, m.T(1.3), 0.6);
  if (how === "legs") return box(m.torso.y1 - 90, 1540, 0.58);
  if (how === "feet") return [300, 1270, 400, 275];
  return [-60, -190, 1120, 1730]; // room for tall hats and wide bags
}
function thumb(r, o = {}, how = "full") { const v = crop(r, how); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v.join(" ")}" width="${Math.round((v[2] / v[3]) * 160)}" height="160">${draw(r, o)}</svg>`; }

// ---- Controls ----
/** A row of pictures to tap. get(id): is it on. set(id): tapped. art(id): the small picture. */
function tiles(title, ids, { kind, get, set, art }) {
  const all = ids.map((id) => { const img = el("img", { alt: "" }); return { id, img, b: el("button", { type: "button", className: "tile", "data-id": id, onclick: () => set(id) }, img, word(kind, id)) }; });
  const row = el("div", { className: all.length > 8 ? "slide two" : "slide", role: "group", "aria-label": title }, ...all.map((t) => t.b)); let last, wait;
  watch(() => {
    for (const t of all) t.b.setAttribute("aria-pressed", get(t.id));
    const now = JSON.stringify(me.look); if (now === last) return;
    clearTimeout(wait); wait = setTimeout(() => all.forEach((t) => later(t.img, () => art(t.id))), last === undefined ? 0 : 350); last = now;
  });
  requestAnimationFrame(() => { const on = all.find((t) => get(t.id)); if (on) row.scrollLeft = on.b.offsetLeft - 120; });
  return block(title, row);
}
function swatches(title, list, get, set, show = () => true) {
  const first = get(), all = HEX.test(first ?? "") && !list.includes(first.toLowerCase()) ? [first, ...list] : list;
  const bs = all.map((c) => [c.toLowerCase(), el("button", { type: "button", className: "swatch", c, "aria-label": `Kulay ${c}`, "data-colour": c, onclick: () => set(c) })]);
  const input = el("input", { type: "color", "aria-label": `${title}, ibang kulay` }); input.onchange = () => set(input.value);
  const box = block(title, el("div", { className: "swatches", role: "group", "aria-label": title }, ...bs.map((b) => b[1]), el("label", { className: "custom" }, "Ibang kulay", input)));
  watch(() => { const v = get()?.toLowerCase(); box.hidden = !show(); for (const [c, b] of bs) b.setAttribute("aria-pressed", c === v); if (HEX.test(v ?? "")) input.value = v; });
  return box;
}
const styles = (title, key, now, how) => tiles(title, OPTIONS[key](base), { kind: key, get: (id) => now() === id, set: (id) => change({ [key]: id }), art: (id) => thumb(toRecipe(base, { ...me.look, [key]: id }), {}, how) });
const tip = (text, show) => { const p = small(text); watch(() => { p.hidden = !show(); }); return p; };

/** Which parts can be changed. Only the ones that do something for this kind of character. */
function groups() {
  const k = kindOf(base), all = [["name", "Pangalan"], ["body", "Katawan"]];
  if (k === "person" || (k === "animal" && base.hair)) all.push(["hair", "Buhok"]);
  if (k !== "thing") { if (!base.custom?.hat || base.hat) all.push(["hat", "Sombrero"]); all.push(["top", "Damit"], ["bottom", "Pang-ibaba"]); }
  if (!base.noLimbs) all.push(["shoes", "Sapatos"]);
  all.push(["face", "Mukha"], ["extras", "Dagdag"]); return all;
}
const PARTS = {
  name() {
    const field = (label, key, max, hint) => {
      const i = el("input", { type: "text", id: `in-${key}`, maxLength: max, value: me[key], placeholder: hint, autocomplete: "off" });
      i.oninput = () => { me[key] = i.value; recipe = toRecipe(base, me.look, me.name); figure.setAttribute("aria-label", `${recipe.name}, ${pack.name}`); remember(); meter(); refresh(); };
      return el("label", { className: "field" }, label, i);
    };
    return [field("Pangalan niya", "name", 24, base.name), field("Linya niyang paulit-ulit", "phrase", 80, "Sandali lang, may tanong ako"), missingLine()];
  },
  body() {
    const k = kindOf(base), limbs = k === "thing" && !base.noLimbs, out = [];
    if (k === "thing") out.push(swatches("Pangunahing kulay", COLOURS.cloth, () => me.look.main ?? mainOf(base), (main) => change({ main })));
    else out.push(swatches(k === "animal" ? "Kulay ng balahibo" : "Kulay ng mukha", k === "animal" ? COLOURS.fur : COLOURS.skin, () => recipe.skin, (skin) => change({ skin })));
    if (k === "animal" && base.animal?.belly) out.push(swatches("Kulay ng tiyan", COLOURS.fur, () => recipe.animal.belly, (belly) => change({ belly }), () => !recipe.top));
    if (limbs) out.push(swatches("Kulay ng braso at binti", COLOURS.cloth, () => recipe.limbColor ?? OUTLINE, (limb) => change({ limb })));
    if (limbs && !base.noArms && base.hands !== "hoof") out.push(swatches("Kulay ng kamay", COLOURS.cloth, () => recipe.gloves ?? recipe.limbColor ?? OUTLINE, (gloves) => change({ gloves })));
    if (k !== "thing" && !base.arm && !base.leg) out.push(styles("Hubog", "build", () => recipe.build ?? "adult", "full"));
    if (base.custom) out.push(small("May sariling drawing ang karakter na ito. Mananatili iyon kahit ano ang palitan mo."));
    return out;
  },
  hair: () => [styles("Ayos ng buhok", "hair", () => recipe.hair?.style ?? "none", "head"), swatches("Kulay ng buhok", COLOURS.hair, () => recipe.hair?.color, (hairColor) => change({ hairColor }), () => (recipe.hair?.style ?? "none") !== "none")],
  hat() {
    const on = () => Boolean(recipe.hat);
    return [styles("Sombrero", "hat", () => recipe.hat?.style ?? "none", "head"), swatches("Kulay ng sombrero", COLOURS.cloth, () => recipe.hat?.color, (hatColor) => change({ hatColor }), on), swatches("Pangalawang kulay", COLOURS.cloth, () => recipe.hat?.accent, (hatAccent) => change({ hatAccent }), on)];
  },
  top() {
    const on = () => Boolean(recipe.top), pattern = styles("Disenyo", "pattern", () => recipe.top?.pattern ?? "none", "body"); watch(() => { pattern.hidden = !on(); });
    return [styles("Damit", "top", () => recipe.top?.style ?? "none", "body"), tip("Nakatago ang pang-ibaba habang nakabestida siya. Babalik ito kapag nagpalit ka ng damit.", () => wearsDress(recipe) && !recipe.bottom && Boolean(base.bottom || me.look.bottom)),
      swatches("Kulay ng damit", COLOURS.cloth, () => recipe.top?.color, (topColor) => change({ topColor }), on), pattern, swatches("Pangalawang kulay", COLOURS.cloth, () => recipe.top?.accent, (topAccent) => change({ topAccent }), on)];
  },
  bottom: () => [tip("Nakabestida siya ngayon, kaya hindi kita ang pang-ibaba. Magpalit muna sa Damit.", () => wearsDress(recipe)), styles("Pang-ibaba", "bottom", () => recipe.bottom?.style ?? (recipe.bottom ? "pants" : "none"), "legs"), swatches("Kulay ng pang-ibaba", COLOURS.cloth, () => recipe.bottom?.color, (bottomColor) => change({ bottomColor }), () => Boolean(recipe.bottom))],
  shoes: () => [styles("Sapin sa paa", "shoes", () => recipe.shoes?.style ?? "shoes", "feet"), swatches("Kulay ng sapin sa paa", COLOURS.cloth, () => recipe.shoes?.color ?? "#5b3a2e", (shoesColor) => change({ shoesColor }), () => recipe.shoes?.style !== "none")],
  face() {
    const put = (k, v) => ({ face: { ...me.look.face, [k]: v } }), now = (k) => { const v = recipe.face?.[k]; return v === true ? "#2a1b26" : v || null; };
    const tint = (title, k, list) => swatches(title, list, () => now(k), (c) => change(put(k, c)), () => faceOn(recipe, k));
    return [tiles("Detalye ng mukha", faceKeys(base), { kind: "face", get: (k) => faceOn(recipe, k), set: (k) => change(put(k, !faceOn(recipe, k))), art: (k) => thumb(toRecipe(base, faceOn(recipe, k) ? me.look : { ...me.look, ...put(k, true) }), { expr: "neutral" }, "head") }),
      tint("Kulay ng salamin", "glasses", COLOURS.cloth), tint("Kulay ng lipstick", "lips", ["#c2455a", "#b23a48", "#e2705f", "#7d3b6d", "#a5333f"]), styles("Karaniwang mood", "mood", () => recipe.mood ?? "neutral", "head")];
  },
  extras() {
    const now = () => extrasOf(recipe), has = (id) => now().find((e) => e.style === id), without = (id) => now().filter((e) => e.style !== id), ids = [...new Set([...extrasOf(base).map((e) => e.style), ...OPTIONS.extras(base)])];
    const adding = (id) => [...without(id), extrasOf(base).find((e) => e.style === id) ?? { style: id, color: "#d8483f", accent: "#f6c445" }]; let last = now().at(-1)?.style;
    const row = tiles("Mga dagdag", ids, { kind: "extras", get: (id) => Boolean(has(id)), set: (id) => { const off = has(id), next = off ? without(id) : adding(id); last = off ? next.at(-1)?.style : id; change({ extras: next }); }, art: (id) => thumb(toRecipe(base, { ...me.look, extras: has(id) ? now() : adding(id) }), {}, onHead(id) ? "head" : onBack(id) || kindOf(base) === "thing" ? "full" : "body") });
    const tint = (key, title, start) => swatches(title, COLOURS.cloth, () => has(last)?.[key] ?? start, (c) => change({ extras: now().map((e) => (e.style === last ? { ...e, [key]: c } : e)) }), () => Boolean(has(last)));
    const which = small(""); watch(() => { which.hidden = !has(last); if (last) which.textContent = `Kinukulayan ngayon: ${word("extras", last)}`; });
    return [row, which, tint("color", "Kulay ng dagdag", "#d8483f"), tint("accent", "Pangalawang kulay ng dagdag", "#f6c445")];
  },
};

// ---- The four tabs ----
const TABS = {
  pick() {
    const strips = [...packs].sort((a, b) => (b.slug === pack.slug) - (a.slug === pack.slug)).map((p) => {
      const cast = el("div", { className: "cast", hidden: true }), head = el("button", { type: "button", "aria-expanded": "false", onclick: () => open(cast.hidden) }, el("strong", { textContent: p.name }), el("span", { textContent: p.line }));
      async function open(yes) {
        cast.hidden = !yes; head.setAttribute("aria-expanded", yes); if (!yes || cast.childElementCount) return;
        try {
          const full = await loadPack(p.slug); if (cast.childElementCount || !cast.isConnected) return;
          for (const r of full.cast) {
            const q = saved.mine[`${p.slug}/${r.id}`] ?? {}, mine = toRecipe(r, cleanLook(r, q.look), str(q.name, 24)), img = el("img", { alt: "" });
            const b = el("button", { type: "button", "data-character": r.id, onclick: () => { choose(full, r.id); scrollTo(0, 0); } }, img, mine.name);
            cast.append(b); later(img, () => thumb(mine)); watch(() => b.setAttribute("aria-pressed", base === r));
          }
        } catch (e) { console.warn(e); cast.hidden = true; head.setAttribute("aria-expanded", "false"); say("Hindi nabuksan ang pack. Tingnan ang internet mo at pindutin ulit."); }
      }
      if (p.slug === pack.slug) setTimeout(() => open(true));
      return el("section", { className: "pack", c: p.color, "data-pack": p.slug }, head, cast);
    });
    return [el("h2", { textContent: "Sino ang bida mo?" }), ...strips];
  },
  edit() {
    const chips = groups().map(([k, t]) => btn("chip", t, () => { part = k; show("edit"); }, { "aria-pressed": k === part, "data-part": k })), row = el("div", { className: "slide", role: "group", "aria-label": "Parte na papalitan" }, ...chips);
    requestAnimationFrame(() => { row.scrollLeft = chips.find((c) => c.dataset.part === part).offsetLeft - 90; });
    const back = btn("plain", "Ibalik ang huli", () => { if (undo.length) { me.look = undo.pop(); commit(); } }); watch(() => { back.disabled = !undo.length; });
    return [row, ...PARTS[part](), el("div", { className: "pair" }, btn("go", "Halo-halo", () => wear(mix(base)), { id: "mix" }), back), small("Pinaghahalo ng Halo-halo ang itsura. Hindi nito gagalawin ang pangalan at linya."), btn("plain wide", "Ibalik ang original na itsura", () => wear({}))];
  },
  pose() {
    const row = (title, ids, text, get, set) => {
      const bs = ids.map((id) => [id, btn("chip", text(id), () => { set(id); frameStage(); play(); refresh(); })]); watch(() => { for (const [id, b] of bs) b.setAttribute("aria-pressed", get() === id); });
      return block(title, el("div", { className: "row", role: "group", "aria-label": title }, ...bs.map((b) => b[1])));
    };
    const props = base.noLimbs || base.noArms ? [] : pack.props ?? [], halt = () => { if (walking) toggle("walk"); }, prop1 = (id) => props.find((p) => p.id === id);
    return [row("Pose", Object.keys(POSES), (k) => POSE_WORDS[k] ?? k, () => pose, (k) => { pose = k; halt(); }), row("Mukha", Object.keys(FACES), (k) => word("mood", k), expr, (k) => { mood = k; }),
      ...(props.length ? [row("Hawak niya", props.map((p) => p.id), (id) => prop1(id).name, () => (POSES[pose].prop ? prop?.id : null), (id) => { prop = prop1(id); if (!POSES[pose].prop) pose = "hold"; halt(); })] : [])];
  },
  save() {
    const name = fileName(), bgs = [[null, "Walang background"], ["#ffffff", "Puti"], [pack.color, "Kulay ng pack"], [keyColor(recipe), "Pang-chroma key"]].map(([c, t]) => [c, btn("chip", t, () => { bg = c; refresh(); })]);
    watch(() => { for (const [c, b] of bgs) b.setAttribute("aria-pressed", bg === c); });
    const area = (id, label, text) => el("textarea", { id, readOnly: true, value: text, "aria-label": label }), ai = describe(base, recipe, me.phrase), plain = recipeText(base, recipe, me.phrase);
    const goods = (list, svg, size, ext, type) => el("div", { className: "goods" }, ...list.map((p) => { const img = el("img", { alt: "" }); later(img, () => svg(p)); return el("button", { type: "button", className: "tile", onclick: () => work("Ginagawa ang picture", () => svgFile(svg(p), size.w, size.h, `${pack.slug}_${p.id}.${ext}`, type)) }, img, p.name); }));
    const loop = (kind, text) => btn("go", text, () => work("Ginagawa ang video", (o) => loopFile(kind, recipe, { ...o, name })), { id: `save-${kind}` });
    return [missingLine(),
      block("Pictures", el("div", { className: "row", role: "group", "aria-label": "Background" }, ...bgs.map((b) => b[1])),
        btn("go wide", "I-save ang picture na ito", () => work("Ginagawa ang picture", () => poseFile(recipe, still(), bg, `${name}_${pose}.png`)), { id: "save-png" }), small("Mase-save ang pose at mukha na pinili mo sa Ikilos."),
        btn("plain wide", "I-save lahat ng pose sa isang zip", () => work("Ginagawa ang mga picture", (o) => zipFile(recipe, { ...o, prop: pack.props?.[0], bg, name, text: `${plain}\n\n${ai}\n` })), { id: "save-zip" })),
      block("Gumagalaw na video", el("div", { className: "pair" }, loop("talk", "Nagsasalita"), loop("walk", "Naglalakad")), small("MP4 na 4 na segundo, puwedeng ulit-ulitin. Sa CapCut, ilagay bilang Overlay, tapos gamitin ang Chroma key para mawala ang background.")),
      block("Para sa AI", small("I-paste ito sa kahit anong AI chat para pare-pareho ang itsura niya sa bawat script at picture."), area("ai-text", "Paglalarawan para sa AI", ai), btn("go wide", "Kopyahin ang paglalarawan para sa AI", () => copy($("ai-text")), { id: "copy-ai" }),
        el("details", {}, el("summary", { textContent: "Recipe ng karakter" }), area("recipe-text", "Recipe ng karakter", plain), btn("plain wide", "Kopyahin ang recipe", () => copy($("recipe-text"))))),
      ...(pack.places?.length ? [block("Mga lugar", small("Pindutin para i-save."), goods(pack.places, placeSvg, PLACE, "jpg", "image/jpeg"))] : []),
      ...(pack.props?.length ? [block("Mga gamit", small("Pindutin para i-save."), goods(pack.props, propSvg, PROP, "png", "image/png"))] : [])];
  },
};
const fileName = () => recipe.name.normalize("NFD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").toLowerCase() || base.id;
function show(tab) {
  const focus = document.activeElement?.dataset?.part; live = []; waiting.clear(); saved.tab = tab; remember();
  for (const b of $("tabs").children) b.setAttribute("aria-current", b.dataset.tab === tab);
  sheet.replaceChildren(...TABS[tab]()); if (focus) sheet.querySelector(`[data-part="${focus}"]`)?.focus({ preventScroll: true });
}
for (const b of $("tabs").children) b.onclick = () => { if (recipe) { show(b.dataset.tab); scrollTo(0, 0); } };

// ---- Messages and saving ----
const note = $("note"); let hush, job;
function say(text, ...kids) { clearTimeout(hush); note.replaceChildren(el("div", { textContent: text }), ...kids); note.hidden = false; if (!kids.length) hush = setTimeout(() => { note.hidden = true; }, 6000); }
const closer = () => btn("plain", "Isara", () => { note.hidden = true; });
async function copy(area) {
  let ok = true; try { await navigator.clipboard.writeText(area.value); } catch { area.focus(); area.select(); ok = document.execCommand("copy"); }
  say(ok ? "Nakopya na. I-paste mo kung saan mo kailangan." : "Hindi makopya ng browser. Pindutin nang matagal ang text at piliin ang Copy.");
}
/** Makes one file with a progress bar and a stop button, then shares it on a phone or downloads it. */
async function work(text, make) {
  if (job) return; const mine = (job = new AbortController()), bar = el("progress", { max: 1, value: 0 });
  say(`${text}. Huwag munang isara ang page.`, bar, btn("plain", "Itigil", () => mine.abort()));
  try {
    const file = await make({ signal: mine.signal, progress: (v) => { bar.value = v; } }), size = file.size < 1e5 ? `${Math.ceil(file.size / 1024)} KB` : `${(file.size / 1048576).toFixed(1)} MB`;
    const ready = (lead, ...kids) => say(`${lead} ${file.name}, ${size}.`, el("div", { className: "row" }, ...kids, closer()));
    if (canShare(file)) { ready("Handa na:", btn("plain", "I-share", () => share(file)), btn("plain", "I-download", () => download(file))); share(file); }
    else { download(file); ready("Na-download:", btn("plain", "I-download ulit", () => download(file))); }
  } catch (e) {
    if (e.name === "AbortError") say("Itinigil.");
    else if (e.code === "no-video") say("Hindi kaya ng browser na ito gumawa ng MP4. Subukan sa bagong Chrome, o i-save ang zip at pagsunud-sunurin sa CapCut ang walk_1 hanggang walk_8.", closer());
    else { console.warn(e); say("Hindi natapos ang file. Isara ang ibang apps at subukan ulit.", closer()); }
  } finally { job = undefined; }
}

// ---- Start ----
async function start() {
  try {
    const res = await fetch(new URL("./packs.json", import.meta.url)); if (!res.ok) throw new Error("No pack list");
    packs = await res.json(); const first = packs.find((p) => p.slug === saved.pack) ?? packs[0]; choose(await loadPack(first.slug), saved.id);
    show(Object.hasOwn(TABS, saved.tab ?? "") ? saved.tab : "pick"); document.body.dataset.ready = "1";
  } catch (e) { console.warn(e); sheet.replaceChildren(el("p", { textContent: "Hindi nabuksan ang mga karakter. Tingnan ang internet mo, tapos subukan ulit." }), btn("go", "Subukan ulit", () => location.reload())); }
}
start();
if (document.documentElement.dataset.offline) navigator.serviceWorker?.register("sw.js").catch(() => {});
