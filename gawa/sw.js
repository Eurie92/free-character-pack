// Made by scripts/site.mjs.
const NAME = "character-maker-6f8a24e08402", FILES = ["./","index.html","maker/look.js","maker/maker.js","maker/save.js","core/face.js","core/figure.js","core/kit.js","core/licence.js","core/shapes.js","core/wardrobe.js","packs/araw-araw-siya.js","packs/bahay-gulo.js","packs/bansa-bansaan.js","packs/bantay-langit.js","packs/baon-buddies.js","packs/biyaheng-bitin.js","packs/detective-bugtong.js","packs/hayop-facts.js","packs/hearing-barangay.js","packs/hulaan-tunog.js","packs/isang-salita.js","packs/liham-kay-tatay.js","packs/matalinong-diskarte.js","packs/mito-mundo.js","packs/pabula-remix.js","packs/recess-republic.js","packs/saan-galing.js","packs/sino-tatawid.js","packs/taumbayan.js","packs/tawag-ni-tita.js","packs/unang-araw.js","packs/utak-tsamba.js","maker/maker.css","maker/packs.json","maker/montserrat-black.woff2"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith("character-maker-") && k !== NAME).map((k) => caches.delete(k))))));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(NAME).then(async (c) => {
    const had = await c.match(e.request, { ignoreSearch: true }); if (had) return had;
    const res = await fetch(e.request); if (res.status === 200) await c.put(e.request, res.clone()).catch(() => {}); return res;
  }));
});
