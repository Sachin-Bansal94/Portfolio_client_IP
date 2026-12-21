import { launch } from "./browser.mjs";
import assert from "node:assert/strict";
import sharp from "sharp";
import { AxeBuilder } from "@axe-core/playwright";
const browser = await launch();
try {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const p = await ctx.newPage();
  const errors = [];
  p.on("pageerror", (err) => errors.push(err.message));
  p.setDefaultTimeout(6000);
  for (const [page, selector] of [
    ["index", "#youtube"],
    ["lab", "#compare"],
  ]) {
    await p.goto("http://127.0.0.1:8147/" + page + ".html" + selector);
    await p.evaluate(() => document.fonts.ready);
    const block = p.locator(selector);
    await block.scrollIntoViewIfNeeded();
    for (const w of [360, 390, 430, 768, 1024, 1440, 1920]) {
      await p.setViewportSize({ width: w, height: 880 });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        page + w,
      );
      if (w === 390 || w === 1440) {
        await block.scrollIntoViewIfNeeded();
        await p.waitForTimeout(600);
        await sharp(await block.screenshot())
          .resize({ width: 740, withoutEnlargement: true })
          .toFile("qa/" + page + "-cuts-" + w + ".png");
      }
      if (page === "index") {
        await p.locator(".cue").first().click();
        await p.keyboard.press("ArrowLeft");
        assert.equal(
          await p
            .locator(".screen button.video:visible")
            .getAttribute("data-video"),
          "Z1D6tPSXeGw",
        );
        await p.click('[aria-label="Next video"]');
        assert.equal(
          await p.locator(".cue").first().getAttribute("aria-pressed"),
          "true",
        );
      } else {
        await p.click("label[for=byTime]");
        assert.equal(
          await p.locator(".values .timeMeasure:visible").count(),
          3,
        );
        await p.keyboard.press("ArrowLeft");
        assert.equal(
          await p.locator(".values .viewMeasure:visible").count(),
          3,
        );
        assert.equal(await p.locator("#analysis").count(), 0);
      }
    }
    await p.click("#theme");
    await p.setViewportSize({ width: 1440, height: 900 });
    if (page === "lab") await p.click("label[for=byTime]");
    await block.scrollIntoViewIfNeeded();
    await sharp(await block.screenshot())
      .resize(740)
      .toFile("qa/" + page + "-cuts-dark.png");
    const darkAudit = await new AxeBuilder({ page: p })
      .include(selector)
      .analyze();
    assert.deepEqual(
      darkAudit.violations.map((v) => v.id),
      [],
    );
    await p.click("#theme");
    const audit = await new AxeBuilder({ page: p }).include(selector).analyze();
    console.log(
      page,
      audit.violations.map((v) => [v.id, v.nodes[0].target]),
    );
    assert.equal(audit.violations.length, 0);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
