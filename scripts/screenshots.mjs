import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const root = process.env.PREVIEW_URL || "http://127.0.0.1:4173/";
const browser = await chromium.launch();
try {
  await mkdir("docs/screenshots", { recursive: true });
  for (const [name, width, height] of [
    ["desktop", 1440, 960],
    ["mobile", 390, 844],
  ])
    for (const theme of ["light", "dark"]) {
      const page = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        colorScheme: theme,
        reducedMotion: "reduce",
      });
      await page.goto(root);
      await page.evaluate(() => document.fonts.ready);
      const ball = page.locator(".ball");
      await ball.scrollIntoViewIfNeeded();
      await page.waitForFunction(
        () =>
          document
            .querySelector("canvas")
            ?.getContext("2d")
            ?.getImageData(98, 98, 1, 1).data[3] > 0,
      );
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({
        path: "docs/screenshots/" + name + "-" + theme + ".png",
        fullPage: true,
      });
      await page.close();
    }
} finally {
  await browser.close();
}
