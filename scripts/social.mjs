import { chromium } from "playwright";
import fs from "node:fs/promises";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  const roman = await fs.readFile(
      "public/fonts/fraunces-latin-wght-normal.woff2",
    ),
    italic = await fs.readFile("public/fonts/fraunces-latin-wght-italic.woff2");
  const ridges = Array.from({ length: 5 }, (_, i) => {
    const points = Array.from({ length: 101 }, (_, j) =>
      [
        j * 13,
        431 +
          i * 39 +
          Math.sin(j * 0.105 + i) * 38 +
          Math.sin(j * 0.38 + i) * 13,
      ].join(","),
    ).join(" ");
    return (
      '<polygon points="0,630 ' +
      points +
      ' 1300,630" fill="' +
      ["#b6bec1", "#91a4b0", "#728798", "#506777", "#2c4556"][i] +
      '"/>'
    );
  }).join("");
  await page.setContent(
    `<style>@font-face{font-family:F;src:url(data:font/woff2;base64,${roman.toString("base64")})} @font-face{font-family:F;font-style:italic;src:url(data:font/woff2;base64,${italic.toString("base64")})}*{box-sizing:border-box}body{margin:0;background:#f4f1e9;color:#25364c}.art{position:absolute;inset:0;z-index:-1}.title{padding:52px 66px}small{font:19px monospace;letter-spacing:2px;text-transform:uppercase}.mark{font:44px F;letter-spacing:-3px;float:right}.title h1{font:96px/.99 F;margin:70px 0 14px;letter-spacing:-6px}.title em{color:#a85533}p{font:26px system-ui;margin:20px 0}</style><svg class="art" width="1200" height="630"><circle cx="1030" cy="350" r="50" fill="#dcaa78"/>${ridges}</svg><div class="title"><small>Personal portfolio</small><span class="mark">mv.</span><h1>Medhansh <em>Verma.</em></h1><p>Computer Science + Economics at UVA</p></div>`,
  );
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/images/social.png" });
} finally {
  await browser.close();
}
