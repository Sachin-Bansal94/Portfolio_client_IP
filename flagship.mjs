import { launch } from "./browser.mjs";
import assert from "node:assert/strict";
import sharp from "sharp";
import { AxeBuilder } from "@axe-core/playwright";
import fs from "node:fs";
const expected = JSON.parse(fs.readFileSync("qa/snapshots.json", "utf8"));
const browser = await launch();
try {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const p = await ctx.newPage();
  p.setDefaultTimeout(5000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const shot = async (name, sel) => {
    const image = sel
      ? await p.locator(sel).screenshot()
      : await p.screenshot();
    await sharp(image)
      .resize({ width: 600, withoutEnlargement: true })
      .toFile("qa/check-" + name + ".png");
  };
  for (const lab of [true, false]) {
    await p.goto("http://127.0.0.1:8148/" + (lab ? "lab.html" : ""));
    await p.evaluate(() => document.fonts.ready);
    for (const width of [360, 390, 430, 768, 1024, 1920, 1440]) {
      await p.setViewportSize({ width, height: width < 500 ? 844 : 960 });
      const over = await p.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (over) errors.push({ width, over, lab });
      if (width === 390 || width === 1440)
        await shot((lab ? "lab" : "home") + width);
    }
    if (lab) {
      await shot("trend", ".band");
      assert.equal(
        await p.locator("#kpis strong").first().textContent(),
        expected[0].total[0].toLocaleString("en-US"),
      );
      await p.click("text=Quarterly");
      assert.equal(await p.locator("#plot i").count(), 33);
      await p.click("text=Recent");
      assert.equal(await p.locator("#plot i").count(), 28);
      await p.selectOption("#segment", { index: 2 });
      await p.fill("#search", "Farewell");
      assert.equal(await p.locator("#leaders tr").count(), 2);
      await p.selectOption("#sort", { index: 1 });
      await shot("records", ".record");
      await p.click("#reset");
      await shot("recent", ".band");
      assert.equal(
        await p.locator("#leaders tr").count(),
        expected[1].records.length + 1,
      );
      await p.click("#theme");
      await shot("nightlab");
      await p.click("#theme");
    } else {
      for (const [i, id] of ["analyst", "engineer", "creator"].entries()) {
        await p.locator(".facetsNav button").nth(i).focus();
        await p.keyboard.press("Enter");
        assert.equal(
          await p.locator("article:visible").count(),
          i === 2 ? 4 : 2,
        );
        await p.evaluate(() => scrollTo(0, 0));
        await shot(id);
      }
      for (const id of [
        "journey",
        "about",
        "work",
        "contact",
        "beyond",
        "youtube",
      ])
        await shot(id, "#" + id);
    }
    const result = await new AxeBuilder({ page: p }).analyze();
    console.log(
      lab,
      result.violations.map((v) => [v.id, v.nodes[0].target]),
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
