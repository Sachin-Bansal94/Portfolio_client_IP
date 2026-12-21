import { launch } from "./browser.mjs";
import assert from "node:assert/strict";
const browser = await launch();
try {
  const p = await browser.newPage({
    viewport: { width: 360, height: 800 },
    reducedMotion: "reduce",
    hasTouch: true,
  });
  for (const id of ["journey", "about", "beyond", "youtube", "contact"]) {
    await p.goto("http://127.0.0.1:8147/#top");
    await p.evaluate(() => document.fonts.ready);
    if (id === "youtube") await p.evaluate(() => (location.hash = "youtube"));
    else if (id === "contact") await p.tap('header a[href="#contact"]');
    else {
      await p.tap("#menu");
      await p.tap('nav a[href="#' + id + '"]');
    }
    await p.waitForTimeout(500);
    const box = await p.locator("#" + id).boundingBox();
    console.log(id, box.y, box.height);
    assert(box.y >= -2 && box.y < 650);
    assert(
      await p.evaluate(() => document.documentElement.scrollWidth === 360),
    );
  }
} finally {
  await browser.close();
}
