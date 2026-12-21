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
      await shot("scatter", ".scatterPanel");
      const initial = await p.locator("#scatter .midpoint").textContent();
      await p.selectOption("#scaling", "sqrt");
      assert.notEqual(
        initial,
        await p.locator("#scatter .midpoint").textContent(),
      );
      await shot("scatter-sqrt", ".scatterPanel");
      assert.equal(
        await p.locator("#scatter span").count(),
        expected[0].records.filter((v) => v.m[0] != null && v.m[1] != null)
          .length,
      );
      await p.locator("#cursor").press("Home");
      assert.equal(await p.locator("#cursor").inputValue(), "0");
      await p.locator("#cursor").press("ArrowRight");
      assert.equal(await p.locator("#cursor").inputValue(), "1");
      assert((await p.locator("#readout").textContent()).includes("2019-01"));
      await p.fill("#search", "No such video");
      assert.equal(await p.locator("#scatter span").count(), 0);
      assert.equal(await p.locator("#scatter").getAttribute("data-x"), null);
      await p.click("#reset");
      assert.equal(
        await p.locator("#kpis strong").first().textContent(),
        expected[0].total[0].toLocaleString("en-US"),
      );
      await p.click("text=Quarterly");
      assert.equal(await p.locator("#trend tr").count(), 34);
      await p.click("text=Recent");
      assert.equal(await p.locator("#trend tr").count(), 29);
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
      for (const id of [
        "sales",
        "rail",
        "customer",
        "bp",
        "mining",
        "overview",
      ]) {
        await p
          .locator('[data-open="' + id + '"]')
          .first()
          .click();
        await p.waitForSelector("#" + id + "[open]");
        await shot(id, "#" + id);
        await p.keyboard.press("Escape");
      }
      for (const id of [
        "journey",
        "skills",
        "lab",
        "about",
        "work",
        "contact",
        "beyond",
        "youtube",
      ])
        await shot(id, "#" + id);
      await p.setViewportSize({ width: 768, height: 1024 });
      await shot("work-tablet", "#work");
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
