import { launch } from "./browser.mjs";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import sharp from "sharp";
import fs from "node:fs";
const browser = await launch();
try {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const p = await ctx.newPage();
  p.setDefaultTimeout(6000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.on("requestfailed", (r) =>
    errors.push([r.url().split("?")[0], r.failure()?.errorText]),
  );
  const shot = async (name, selector) => {
    const image = selector
      ? await p.locator(selector).screenshot()
      : await p.screenshot();
    fs.writeFileSync("qa/" + name + ".png", image);
    await sharp(image)
      .resize(360)
      .toFile("qa/t-" + name + ".png");
  };
  await p.goto("http://127.0.0.1:8147");
  await p.evaluate(() => document.fonts.ready);
  for (const width of [360, 390, 430, 768, 1024, 1920, 1440]) {
    await p.setViewportSize({ width, height: width < 500 ? 844 : 960 });
    assert(
      await p.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          !document.getAnimations().length,
      ),
      String(width),
    );
    if (width === 390) {
      await shot("mobile");
      await p.click("#menu");
      await p.keyboard.press("Enter");
      assert(p.url().endsWith("#work"));
      await p.click(".brand");
    }
  }
  await p.evaluate(() => scrollTo(0, 0));
  await shot("desktop");
  assert(
    await p.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')].every((a) =>
        document.querySelector(a.hash),
      ),
    ),
  );
  await p.click("#theme");
  await p.reload();
  await p.waitForSelector("body.dark");
  await p.evaluate(() => document.fonts.ready);
  await shot("dark");
  const audit = async (name) => {
    const { violations } = await new AxeBuilder({ page: p }).analyze();
    fs.writeFileSync(
      "qa/" + name + ".json",
      JSON.stringify(violations, null, 2),
    );
    console.log(
      name,
      violations.map((v) => [v.id, v.nodes[0].target]),
    );
  };
  await audit("dark");
  await p.click("#theme");
  for (const [i, name] of ["work", "analytics", "design"].entries()) {
    await p.locator(".paths button").nth(i).click();
    assert.equal(await p.locator("article:visible").count(), [3, 2, 1][i]);
    await shot(name, "#work");
  }
  await p.click(".paths button");
  for (const id of ["sales", "customer", "rail", "mining", "bp", "overview"]) {
    await p
      .locator('[data-open="' + id + '"]')
      .first()
      .click();
    await p.waitForSelector("#" + id + "[open]");
    if (id === "overview") {
      await shot("recruiter");
      const [file] = await Promise.all([
        p.waitForEvent("download"),
        p.click("[download]"),
      ]);
      assert.equal(await file.failure(), null);
    }
    await p.keyboard.press("Escape");
  }
  for (const id of ["journey", "beyond", "youtube", "contact"]) {
    await p.locator("#" + id).scrollIntoViewIfNeeded();
    await p.waitForTimeout(600);
    await shot(id, "#" + id);
  }
  await audit("light");
  assert.equal(
    await p
      .locator("img")
      .evaluateAll(
        (imgs) =>
          imgs.filter(
            (i) => i.getClientRects().length && i.complete && !i.naturalWidth,
          ).length,
      ),
    0,
  );
  await p.click("#beyond button");
  await p.waitForTimeout(5500);
  await shot("player");
  console.log(
    await p
      .frames()[1]
      ?.evaluate(() => [
        document.querySelector("video")?.currentTime,
        document.body.innerText.slice(0, 110),
      ]),
  );
  console.log(
    "player",
    p.frames().map((f) => f.url().slice(0, 60)),
  );
  await p.click("#player .close");
  await p.waitForSelector("iframe", { state: "detached" });
  console.log("checks complete", errors.slice(0, 12));
} finally {
  await browser.close();
}
