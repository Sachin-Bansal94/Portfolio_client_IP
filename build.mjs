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
const approved = JSON.parse(
  readFileSync("public-content.json", "utf8").replace(/^\uFEFF/, ""),
);
if (approved.analytics.length)
  throw Error("Public analytics require a reviewed schema");
for (const photo of approved.photos)
  for (const suffix of ["", "-sm"]) {
    const file = photo + suffix + ".webp";
    copyFileSync("assets/" + file, "dist/" + file);
  }
copyFileSync("lab.css", "dist/lab.css");
await sharp("assets/irctc.png")
  .extract({ left: 0, top: 1990, width: 1100, height: 610 })
  .webp()
  .toFile("dist/rail.webp");
const url = process.env.SITE_URL ? new URL("/", process.env.SITE_URL).href : "";
for (const page of approved.pages) {
  const canonical = url + (page === "index.html" ? "" : page);
  let html = readFileSync(page, "utf8").replaceAll("BASE_URL", url);
  if (url) {
    html = html.replace(
      "</head>",
      `<link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}"></head>`,
    );
    writeFileSync(
      "dist/sitemap.xml",
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url><url><loc>${url}lab.html</loc></url></urlset>`,
    );
  }
  writeFileSync(
    "dist/robots.txt",
    "User-agent: *\nAllow: /" +
      (url ? "\nSitemap: " + url + "sitemap.xml" : ""),
  );
  writeFileSync("dist/" + page, html);
}
