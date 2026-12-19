import { launch } from "./browser.mjs";
import sharp from "sharp";
const browser = await launch();
const p = await browser.newPage({ reducedMotion: "reduce" });
for (const width of [1440, 390, 768]) {
  await p.setViewportSize({ width, height: 900 });
  await p.goto("http://127.0.0.1:8147");
  await p.evaluate(() => document.fonts.ready);
  await sharp(await p.screenshot())
    .resize(Math.min(width, 820))
    .toFile("qa/r" + process.argv[2] + width + ".png");
}
await browser.close();
