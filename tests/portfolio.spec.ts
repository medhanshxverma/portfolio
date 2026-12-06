import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { routes, cardIds } from "../lib/site";
import fault from "../public/demos/fault.json";
for (const width of [1440, 1280, 768, 390, 320])
  for (const theme of ["light", "dark"] as const) {
    test(`home at ${width} in ${theme}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      await page.goto("./");
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(page.locator("h1")).toContainText("Medhansh");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      expect(errors).toEqual([]);
    });
  }
for (const r of routes) {
  test("route and accessibility " + r.path, async ({ page }) => {
    await page.goto("." + r.path);
    await expect(page.locator("h1")).toHaveCount(1);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  });
}
test("dark homepage accessibility", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("./");
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
  ).toEqual([]);
});
test("mobile navigation, theme and public résumé download", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await page.getByRole("button", { name: "Switch color theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Résumé" })
    .click();
  await expect(page.locator("h1")).toHaveText("Medhansh Verma.");
  const downloaded = page.waitForEvent("download");
  await page.getByText("Download résumé PDF").click();
  const file = await downloaded;
  expect(file.suggestedFilename()).toBe("medhansh-verma.pdf");
  const bytes = await readFile((await file.path())!);
  expect(createHash("sha256").update(bytes).digest("hex")).toBe(
    "5a851dba0e9d6f3cfa2784decc6fdb4b552d32f82a674a837dc74144cdaad790",
  );
});
test("palette finds articles, handles empty results and restores focus", async ({
  page,
}) => {
  await page.goto("./");
  await page.keyboard.press("Control+k");
  const field = page.getByRole("combobox", {
    name: "Search projects, people and commands",
  });
  await field.fill("One Thing AI");
  await expect(page.getByRole("option").first()).toContainText("Cricket");
  await field.fill("zzzzzzzzzzzz");
  await expect(page.getByText(/No results/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Search portfolio" }),
  ).toBeFocused();
  await page.keyboard.press("Meta+k");
  await field.fill("Faultline");
  await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toHaveText("Faultline.");
});
test("recorded previews and source assets", async ({ page }) => {
  await page.goto("./");
  const seek = page.getByLabel("Seek tracking sequence");
  await page.getByRole("button", { name: "Play tracking sequence" }).click();
  await expect.poll(() => seek.inputValue()).not.toBe("70");
  await page.getByRole("button", { name: "Pause tracking sequence" }).click();
  await seek.focus();
  await page.keyboard.press("Home");
  await expect(seek).toHaveValue("0");
  await page.getByLabel("Follow track").selectOption("0:1");
  await expect(page.getByLabel("Follow track")).toHaveValue("0:1");
  await page.goto("./projects/faultline/");
  for (let i = 1; i < 6; i++) {
    await page.getByRole("button", { name: "Next incident event" }).click();
    await expect(page.locator(".demoDetails")).toContainText(
      fault.events[i].detail,
    );
    await expect(page.locator("time")).toHaveAttribute(
      "datetime",
      fault.events[i].timestamp,
    );
  }
  await page.getByRole("button", { name: "Restart incident replay" }).click();
  await expect(page.locator(".demoDetails")).toContainText("First lease");
});
test("recording unavailable leaves case study accessible", async ({ page }) => {
  await page.route("**/demos/pitch.json", (route) => route.abort());
  await page.goto("./");
  await page.getByRole("button", { name: "Play tracking sequence" }).click();
  await expect(
    page.getByRole("alert").filter({ hasText: "Recording unavailable" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "PitchVision live demo" }),
  ).toBeVisible();
});
test("filter, keyboard rearrange, persist and reset", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Personal", exact: true }).click();
  await expect(page.locator(".tile")).toHaveCount(4);
  await page.getByRole("button", { name: "Arrange" }).click();
  const handle = page.getByRole("button", {
    name: "Move Blue Ridge",
    exact: true,
  });
  await handle.focus();
  await page.keyboard.press("Space", { delay: 120 });
  await expect(
    page.getByText(
      "Draggable item ridge was moved over droppable area ridge.",
      { exact: true },
    ),
  ).toBeAttached();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByText(
      "Draggable item ridge was moved over droppable area awards.",
      { exact: true },
    ),
  ).toBeAttached();
  await page.keyboard.press("Space", { delay: 120 });
  await expect
    .poll(() =>
      page.evaluate(
        () => JSON.parse(localStorage.getItem("mv-order") || "[]")[0],
      ),
    )
    .toBe("awards");
  await page.reload();
  await expect(page.locator(".tile").first()).toHaveClass(/awards/);
  await page.keyboard.press("Control+k");
  await page
    .getByRole("combobox", { name: "Search projects, people and commands" })
    .fill("Reset homepage");
  await page.keyboard.press("Enter");
  await expect(page.locator(".tile").first()).toHaveClass(/ridge/);
  await expect(page.locator(".tile")).toHaveCount(cardIds.length);
});
test("step buttons move without dragging", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Arrange" }).click();
  await page
    .getByRole("button", { name: "Move Blue Ridge later", exact: true })
    .click();
  await expect(page.locator(".tile").first()).toHaveClass(/awards/);
  await page
    .getByRole("button", { name: "Move Blue Ridge earlier", exact: true })
    .click();
  await expect(page.locator(".tile").first()).toHaveClass(/ridge/);
});
test("pointer rearrangement", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Arrange" }).click();
  const a = await page
    .getByRole("button", { name: "Move Blue Ridge", exact: true })
    .boundingBox();
  const b = await page.locator(".tile.awards").boundingBox();
  if (!a || !b) throw Error("Missing drag handles");
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 15 });
  await page.mouse.up();
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("mv-order")))
    .toBeTruthy();
});
test("milestones, ball and calculator", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "GMU", exact: true }).click();
  await expect(page.locator(".journeyLink")).toHaveText(/Mason/);
  const ball = page.getByRole("button", { name: /Rotate cricket ball/ });
  await ball.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => {
    const c = document.querySelector("canvas");
    return c && c.getContext("2d")!.getImageData(98, 98, 1, 1).data[3] > 0;
  });
  const before = await page
    .locator("canvas")
    .evaluate((c) => (c as HTMLCanvasElement).toDataURL());
  await ball.focus();
  await page.keyboard.press("ArrowLeft");
  await expect
    .poll(() =>
      page
        .locator("canvas")
        .evaluate((c) => (c as HTMLCanvasElement).toDataURL()),
    )
    .not.toBe(before);
  await page.goto("./about/");
  await page.getByLabel("Legal balls left").fill("10");
  await expect(page.locator("output")).toHaveText(
    "19.20 runs per six-ball over",
  );
  await page.getByLabel("Legal balls left").fill("0");
  await expect(page.locator("output")).toContainText("at least one");
});
test("small touch layouts retain accessible controls on all pages", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 320, height: 750 },
    isMobile: true,
    hasTouch: true,
    colorScheme: "dark",
  });
  const page = await context.newPage();
  const root =
    "http://127.0.0.1:4173" + (process.env.NEXT_PUBLIC_BASE_PATH || "");
  try {
    for (const route of routes) {
      await page.goto(root + route.path);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(320);
      const scan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        scan.violations.map((v) => [
          route.path,
          v.id,
          v.nodes.map((n) => n.target),
        ]),
      ).toEqual([]);
    }
    await page.goto(root + "/");
    await page.getByRole("button", { name: "Search portfolio" }).tap();
    await page
      .getByRole("combobox", { name: "Search projects, people and commands" })
      .fill("cricket");
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(scan.violations.map((v) => v.id)).toEqual([]);
  } finally {
    await context.close();
  }
});
test("touch drag persists a rearranged card", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  try {
    const page = await context.newPage();
    await page.goto(
      "http://127.0.0.1:4173" + (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/",
    );
    await page.getByRole("button", { name: "Arrange" }).tap();
    const handle = page.getByRole("button", {
      name: "Move Blue Ridge",
      exact: true,
    });
    await handle.scrollIntoViewIfNeeded();
    const a = await handle.boundingBox(),
      b = await page.locator(".tile.awards").boundingBox();
    if (!a || !b) throw Error("Touch handles missing");
    const client = await context.newCDPSession(page);
    const x = a.x + a.width / 2,
      y = a.y + a.height / 2;
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y }],
    });
    for (let i = 1; i <= 12; i++) {
      await client.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [
          {
            x: x + ((b.x + b.width / 2 - x) * i) / 12,
            y: y + ((b.y + b.height / 2 - y) * i) / 12,
          },
        ],
      });
    }
    await client.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem("mv-order")))
      .toBeTruthy();
  } finally {
    await context.close();
  }
});
test("optional footage seeks to the same observation", async ({ page }) => {
  await page.goto("./projects/pitchvision/");
  await expect(page.locator("video")).toHaveCount(0);
  await page.getByLabel("Show footage").check();
  const video = page.locator("video");
  await expect
    .poll(() => video.evaluate((el) => (el as HTMLVideoElement).currentTime))
    .toBeCloseTo(70 / 8, 2);
  const range = page.getByLabel("Seek tracking sequence");
  await range.focus();
  await page.keyboard.press("End");
  await expect
    .poll(() => video.evaluate((el) => (el as HTMLVideoElement).currentTime))
    .toBeCloseTo(111 / 8, 2);
  await page.getByLabel("Show trail").uncheck();
  await expect(page.getByLabel("Show trail")).not.toBeChecked();
});

test("playable desk toys respond to aiming, drawing and playback", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect(page.locator(".tile")).toHaveCount(2);
  const board = page.getByRole("button", { name: "Aim carrom striker" });
  await board.scrollIntoViewIfNeeded();
  const b = (await board.boundingBox())!;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height * 0.72);
  await page.mouse.down();
  await page.mouse.move(
    b.x + (b.width * 15) / 240,
    b.y + (b.height * 15) / 160,
    { steps: 12 },
  );
  await page.mouse.up();
  await expect(page.locator(".toyFooter")).toContainText(
    "1 pocketed / 1 shot",
  );
  await board.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(page.locator(".toyFooter")).toContainText("2 shots");
  await page.getByRole("button", { name: "Reset carrom board" }).click();
  await expect(page.locator(".toyFooter")).toContainText("0 shots");
  const matrix = page.getByRole("button", {
    name: "Draw on the pixel marquee",
  });
  await page.getByRole("button", { name: "Rose", exact: true }).click();
  await matrix.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Space");
  await expect(matrix.locator("rect").nth(1)).toHaveAttribute(
    "fill",
    "#ef94b0",
  );
  const m = (await matrix.boundingBox())!;
  await page.mouse.move(m.x + m.width / 32, m.y + m.height / 14);
  await page.mouse.down();
  await page.mouse.move(m.x + (m.width * 9) / 32, m.y + m.height / 14, {
    steps: 5,
  });
  await page.mouse.up();
  await expect(matrix.locator("rect").nth(4)).toHaveAttribute(
    "fill",
    "#ef94b0",
  );
  await page.getByRole("button", { name: "Roll sign" }).click();
  await expect(matrix).toBeDisabled();
  await expect(matrix.locator("rect").first()).toHaveAttribute(
    "fill",
    "#2a3643",
  );
  await page.getByRole("button", { name: "Stop", exact: true }).click();
  await expect(matrix).toBeEnabled();
  await page.getByRole("button", { name: "Reset pixel marquee" }).click();
  await expect(matrix.locator("rect").nth(1)).toHaveAttribute(
    "fill",
    "#2a3643",
  );
});
