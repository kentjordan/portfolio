// Renders each slide of src/slides.html to out/NN-name.png at 1080x1350.
// Drawn at 2x in headless Brave, then scaled down, so edges stay smooth.
//
// Needs puppeteer-core somewhere: PUPPETEER_DIR=<folder with node_modules/puppeteer-core>
// Run from anywhere: node social/render.mjs [slide numbers...]
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const here = dirname(fileURLToPath(import.meta.url));
const sharp = createRequire(import.meta.url)(join(here, "../node_modules/sharp"));
const puppeteer = createRequire(join(process.env.PUPPETEER_DIR ?? here, "x.js"))("puppeteer-core");
const browserPath = "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";

const names = ["hero", "what-i-do", "featured-work", "machine-learning", "applied-ai", "certificates-and-awards", "experience", "about", "contact"];
const pick = process.argv.slice(2).map(Number);
const out = join(here, "out");
mkdirSync(out, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  args: ["--allow-file-access-from-files", "--hide-scrollbars", "--use-angle=metal"],
  userDataDir: join(here, ".profile"),
});
try {
  const page = await browser.newPage();
  page.on("console", (m) => m.type() === "error" && console.error("page:", m.text()));
  await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 2 });
  for (const [i, name] of names.entries()) {
    const n = i + 1;
    if (pick.length && !pick.includes(n)) continue;
    await page.goto(`file://${join(here, "src/slides.html")}?s=${n}`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode().catch(() => {}))));
    const raw = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: 1080, height: 1350 } });
    const file = join(out, `${String(n).padStart(2, "0")}-${name}.png`);
    await sharp(raw).resize(1080, 1350, { kernel: "lanczos3" }).png().toFile(file);
    console.log(file);
  }
} finally {
  await browser.close();
}
