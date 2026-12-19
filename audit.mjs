import lighthouse from "lighthouse";
import fs from "node:fs";
import { executablePath } from "./browser.mjs";
import { launch as chrome } from "chrome-launcher";
const instance = await chrome({
  chromePath: executablePath,
  chromeFlags: ["--headless", "--disable-gpu"],
});
try {
  const { lhr, report } = await lighthouse("http://127.0.0.1:8147/", {
    port: instance.port,
    output: "html",
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
  });
  fs.writeFileSync("qa/lighthouse.html", report);
  console.log(
    Object.values(lhr.categories).map((x) => [x.title, x.score]),
    Object.values(lhr.audits)
      .filter((x) => x.score === 0)
      .map((x) => x.id),
  );
} finally {
  await instance.kill();
}
