// Fast review stills: bundle once, keep one GPU Chrome open, render many
// frames, then paste them side by side.
// usage: node scripts/frames.mjs <Comp> <out.png> <scale> frame frame ...
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [comp, out, scaleArg, ...frames] = process.argv.slice(2);
const scale = Number(scaleArg);
const t0 = Date.now();
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), rspack: true });
const browser = await openBrowser("chrome", { chromiumOptions: { gl: "angle" } });
const composition = await selectComposition({ serveUrl, id: comp, puppeteerInstance: browser, chromiumOptions: { gl: "angle" } });
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "frames-"));
const files = [];
for (const [i, f] of frames.entries()) {
  const file = path.join(dir, `${String(i).padStart(3, "0")}.png`);
  await renderStill({ serveUrl, composition, frame: Number(f), output: file, scale, puppeteerInstance: browser, chromiumOptions: { gl: "angle" }, overwrite: true });
  files.push(file);
}
await browser.close({ silent: true });
execFileSync("python", ["-c", `
import sys
from PIL import Image
ims=[Image.open(f) for f in sys.argv[2:]]
w,h=ims[0].size; s=Image.new('RGB',(w*len(ims),h))
for i,im in enumerate(ims): s.paste(im,(i*w,0))
s.save(sys.argv[1])`, path.resolve(out), ...files]);
fs.rmSync(dir, { recursive: true, force: true });
console.log(`${frames.length} frames in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
