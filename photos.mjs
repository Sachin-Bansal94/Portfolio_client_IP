import sharp from "sharp";
import fs from "node:fs";
const root = "client_assets/";
const files = fs
  .readdirSync(root)
  .filter((f) => f.endsWith(".jpeg"))
  .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
if (files.length !== 4 || !files[3].endsWith("PM.jpeg"))
  throw Error("Check source set");
for (const [i, name, w, h, y] of [
  [3, "indu", 1000, 1200, 112],
  [2, "personal", 1040, 1270, 210],
  [0, "office", 864, 928, 46],
  [1, "team", 820, 790, 45],
]) {
  const left = i < 2 ? (960 - w) / 2 : (1200 - w) / 2;
  for (const width of [w, 520])
    await sharp(root + files[i])
      .extract({ left, top: y, width: w, height: h })
      .resize(width)
      .webp({ quality: 86 })
      .toFile("assets/" + name + (width === 520 ? "-sm" : "") + ".webp");
}
