import { launch } from "./browser.mjs";
import assert from "node:assert/strict";
import { AxeBuilder } from "@axe-core/playwright";
const browser = await launch();
try {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const p = await ctx.newPage();
  p.setDefaultTimeout(5000);
  await p.goto("http://127.0.0.1:8147/");
  for (const width of [390, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    await p.click("[data-open=sales]");
    const metrics = () => p.locator("#summary strong").allTextContents();
    assert.deepEqual(await metrics(), [
      "$1,201,681",
      "$120,168",
      "8,523",
      "3.97",
    ]);
    assert.equal(await p.locator("#ranking div").count(), 10);
    await p.locator("#sales").screenshot({ path: "qa/sales" + width + ".png" });
    assert(
      await p
        .locator("#sales")
        .evaluate((e) => e.scrollWidth === e.clientWidth),
    );
    await p.selectOption("#tier", "Tier 2");
    assert.equal((await metrics())[1], "$131,050");
    await p.selectOption("#category", "Snack Foods");
    assert.equal(await p.locator("#ranking div").count(), 3);
    assert.notEqual((await metrics())[1], "$131,050");
    await p.selectOption("#category", "");
    await p.selectOption("#tier", "");
    console.log(
      width,
      (
        await new AxeBuilder({ page: p }).include("#sales").analyze()
      ).violations.map((v) => v.id),
    );
    await p.keyboard.press("Escape");
    await p.click("[data-open=rail]");
    await p.click("#rail summary");
    await p.keyboard.press("Escape");
  }
} finally {
  await browser.close();
}
