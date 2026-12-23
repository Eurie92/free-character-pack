// Turns drawings into files on this device: PNG, JPG, zip and MP4. Nothing is sent anywhere.
import { LOOPS, figureSvg, keyColor, shots, zip } from "../core/kit.js";
import { VIEW } from "../core/figure.js";

const FPS = 24, VIDEO = { width: 720, height: 996, bitrate: 2.5e6 };
export const svgUrl = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;
const picture = (svg) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("The picture could not be drawn.")); i.src = svgUrl(svg); });
const canvasOf = (width, height) => Object.assign(document.createElement("canvas"), { width, height });
const stop = (signal) => { if (signal?.aborted) throw new DOMException("Stopped", "AbortError"); };
const blobOf = (canvas, type) => new Promise((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error("Not enough memory for the picture."))), type, 0.92));

async function paint(canvas, svg) { const i = await picture(svg), c = canvas.getContext("2d"); c.clearRect(0, 0, canvas.width, canvas.height); c.drawImage(i, 0, 0, canvas.width, canvas.height); }
export async function svgFile(svg, w, h, name, type = "image/png") { const k = canvasOf(w, h); await paint(k, svg); return new File([await blobOf(k, type)], name, { type }); }
export const poseFile = (r, o, bg, name) => svgFile(figureSvg(r, o, { bg }), VIEW.w, VIEW.h, name);

export async function zipFile(r, { prop, bg, name, text, progress, signal }) {
  const all = shots(r, prop), files = [{ name: `${name}/karakter.txt`, data: new TextEncoder().encode(text) }], k = canvasOf(VIEW.w, VIEW.h);
  for (const [i, s] of all.entries()) {
    stop(signal); await paint(k, figureSvg(r, s.o, { bg }));
    files.push({ name: `${name}/${s.name}.png`, data: new Uint8Array(await (await blobOf(k, "image/png")).arrayBuffer()) }); progress((i + 1) / all.length);
  }
  return new File(zip(files), `${name}.zip`, { type: "application/zip" });
}

const noVideo = () => Object.assign(new Error("No MP4 encoder"), { code: "no-video" });
/** A four-second loop on a solid colour that CapCut can remove with chroma key. */
export async function loopFile(kind, r, { name, progress, signal }) {
  if (typeof VideoEncoder === "undefined") throw noVideo();
  const MB = await import("./mediabunny.min.mjs");
  if (!(await MB.canEncodeVideo("avc", VIDEO).catch(() => false))) throw noVideo();
  stop(signal);
  const loop = LOOPS[kind], one = loop.seconds * FPS, n = 4 * FPS, bg = keyColor(r), k = canvasOf(VIDEO.width, VIDEO.height), c = k.getContext("2d", { alpha: false });
  const out = new MB.Output({ format: new MB.Mp4OutputFormat({ fastStart: "in-memory" }), target: new MB.BufferTarget() }), video = new MB.CanvasSource(k, { codec: "avc", bitrate: VIDEO.bitrate, keyFrameInterval: 1 });
  out.addVideoTrack(video, { frameRate: FPS });
  try {
    await out.start();
    for (let i = 0; i < n; i++) {
      stop(signal); const p = await picture(figureSvg(r, loop.frame(r, (i % one) / one), { bg, width: VIDEO.width }));
      c.fillStyle = bg; c.fillRect(0, 0, k.width, k.height); c.drawImage(p, 0, 0, k.width, k.height); await video.add(i / FPS, 1 / FPS); progress((i + 1) / n);
    }
    await out.finalize();
  } catch (e) { await out.cancel().catch(() => {}); throw e; }
  return new File([out.target.buffer], `${name}_${kind}.mp4`, { type: "video/mp4" });
}

/** Only phones and tablets get the share sheet. A PC downloads. */
export const canShare = (file) => { try { return matchMedia("(pointer: coarse)").matches && Boolean(navigator.canShare?.({ files: [file] })); } catch { return false; } };
/** The browser may refuse when the file took long to make. The page keeps a share button on screen for that. */
export const share = (file) => navigator.share({ files: [file] }).catch(() => {});
export function download(file) {
  const url = URL.createObjectURL(file), a = Object.assign(document.createElement("a"), { href: url, download: file.name });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}
