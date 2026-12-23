const note = document.getElementById("note"), box = document.getElementById("box"), area = box.querySelector("textarea");
let timer;
function say(text) { note.textContent = text; note.hidden = false; clearTimeout(timer); timer = setTimeout(() => (note.hidden = true), 3500); }
// Facebook, Messenger, Instagram and TikTok open links in their own small browser, which often blocks downloads.
if (/FBAN|FBAV|FB_IAB|Messenger|Instagram|musical_ly|BytedanceWebview|TikTok/i.test(navigator.userAgent)) document.getElementById("inapp").hidden = false;
async function copy(text, done) {
  try { await navigator.clipboard.writeText(text); say(done); }
  catch { area.value = text; box.showModal(); area.focus(); area.select(); }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-prompt], [data-copy], [data-link]"); if (!b) return;
  if (b.dataset.link !== undefined) return void copy(document.querySelector("link[rel=canonical]").href, "Nakopya ang link.");
  const from = b.dataset.prompt ? document.getElementById(`p-${b.dataset.prompt}`) : document.getElementById(b.dataset.copy);
  copy(from.textContent, "Nakopya. I-paste sa AI.");
});
