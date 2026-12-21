import { launch } from "./browser.mjs";
import { pathToFileURL } from "node:url";
const browser = await launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  reducedMotion: "reduce",
});
await page.goto(pathToFileURL("dist/index.html").href);
await page.addStyleTag({
  content:
    ".actions,header,.social,.facts,.status{display:none}.hero.wrap{height:630px;align-content:center}.intro{height:630px}.hero h1{font-size:88px}.hero .portrait{width:290px}.hero p{font-size:20px}",
});
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "dist/share.jpg", quality: 94 });
await page.evaluate(() => {
  document.body.replaceChildren(
    ...document.querySelector("#overview").children,
  );
});
await page.addStyleTag({
  content:
    "body{padding:36px;font-size:14px}h2{font-size:55px}.pill,.close{display:none}p{font-size:14px;max-width:none;margin:8px 0}h3{color:var(--accent);margin-bottom:6px}",
});
await page.pdf({ path: "dist/Indu-Patel-profile.pdf", format: "A4" });
await browser.close();
