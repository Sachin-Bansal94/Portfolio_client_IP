import sharp from "sharp";
import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from "node:fs";
mkdirSync("dist/assets", { recursive: true });
for (const f of [
  "style.css",

  "mark.svg",
  "assets/dashboard.png",
  "assets/irctc.png",
])
  copyFileSync(f, "dist/" + f);
for (const [pkg, file, name] of [
  ["@fontsource-variable/manrope", "manrope-latin-wght-normal", "sans"],
  [
    "@fontsource/instrument-serif",
    "instrument-serif-latin-400-italic",
    "italic",
  ],
]) {
  const base = "node_modules/" + pkg;
  copyFileSync(base + "/files/" + file + ".woff2", "dist/" + name + ".woff2");
  copyFileSync(base + "/LICENSE", "dist/" + name + "-license.txt");
}
const groups = JSON.parse(readFileSync("assets/totals.json", "utf8"));
writeFileSync(
  "dist/app.js",
  "const groups = " +
    JSON.stringify(groups) +
    ";" +
    readFileSync("app.js", "utf8"),
);
const mask = Buffer.from(
  `<svg width="578" height="534" xmlns="http://www.w3.org/2000/svg"><path d="M44 534L74 389Q84 328 172 305L177 264L187 208L189 177Q207 93 240 63Q268 36 291 57Q320 34 355 86Q368 110 368 187L384 307Q455 319 463 391L503 534Z"/></svg>`,
);
await sharp("assets/portrait.webp")
  .extract({ left: 8, top: 373, width: 578, height: 534 })
  .ensureAlpha()
  .composite([{ input: mask, blend: "dest-in" }])
  .webp({ quality: 96 })
  .toFile("dist/indu.webp");
await sharp("assets/irctc.png")
  .extract({ left: 0, top: 1990, width: 1100, height: 610 })
  .webp()
  .toFile("dist/rail.webp");
const url = process.env.SITE_URL ? new URL("/", process.env.SITE_URL).href : "";
let html = readFileSync("index.html", "utf8").replaceAll("BASE_URL", url);
if (url) {
  html = html.replace(
    "</head>",
    `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"></head>`,
  );
  writeFileSync(
    "dist/sitemap.xml",
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>`,
  );
}
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /" + (url ? "\nSitemap: " + url + "sitemap.xml" : ""),
);
writeFileSync("dist/index.html", html);
