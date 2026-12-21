import { launch } from "./browser.mjs";
import assert from "node:assert/strict";
const browser = await launch();
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await page.goto("http://127.0.0.1:8147/");
  for (const cue of await page.locator("#youtube .cue").all()) {
    await cue.click();
    const button = page.locator("#youtube .video:visible");
    assert.equal(await cue.getAttribute("aria-pressed"), "true");
    await button.click();
    const frame = page.frameLocator("#player iframe");
    try {
      await frame
        .locator("video")
        .first()
        .evaluate(
          async (video) => {
            for (let i = 0; i < 20; i++) {
              if (video.currentTime > 0 && video.muted) return true;
              await new Promise((resolve) => setTimeout(resolve, 500));
            }
            throw Error("Muted playback not confirmed");
          },
          null,
          { timeout: 12000 },
        );
      console.log(await button.textContent(), "muted playback OK");
    } catch (e) {
      console.log(e.message.slice(0, 120));
      process.exitCode = 1;
    }
    await page.click("#player .close");
    await page.waitForSelector("#player iframe", { state: "detached" });
    assert.equal(await page.locator("iframe").count(), 0);
  }
} finally {
  await browser.close();
}
