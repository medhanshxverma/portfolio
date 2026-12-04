import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import replay from "../public/demos/fault.json";
test("vision loads on demand, plays, seeks, selects a track and toggles overlays", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (r) => requests.push(r.url()));
  await page.goto("./");
  await expect(page.locator("#labWorkspace")).toBeHidden();
  expect(
    requests.some(
      (r) => r.endsWith("/vision-boxes.json") || r.endsWith(".mp4"),
    ),
  ).toBe(false);
  await page.getByRole("button", { name: "Vision Follow a player" }).click();
  const lab = page.getByRole("region", { name: "Vision playground" });
  await expect(lab.getByLabel("Inspect track")).toBeVisible();
  await lab.getByRole("button", { name: "Play clip" }).click();
  await expect
    .poll(() => lab.getByLabel("Observation frame").inputValue())
    .not.toBe("0");
  await lab.getByRole("button", { name: "Pause clip" }).click();
  const seek = lab.getByLabel("Observation frame");
  await seek.focus();
  await page.keyboard.press("End");
  await expect(seek).toHaveValue("111");
  await expect
    .poll(() =>
      lab.locator("video").evaluate((v) => (v as HTMLVideoElement).currentTime),
    )
    .toBeCloseTo(13.875, 2);
  await lab.getByLabel("Inspect track").selectOption("0:1");
  await lab.getByLabel("Boxes", { exact: true }).uncheck();
  await expect(lab.locator(".videoPlate rect")).toHaveCount(0);
  await lab.getByLabel("Trail", { exact: true }).uncheck();
  await expect(lab.locator(".videoPlate path")).toHaveCount(0);
  await lab.getByLabel("Boxes", { exact: true }).check();
  expect(await lab.locator(".videoPlate rect").count()).toBeGreaterThan(0);
});
test("Vision can recover from a missing asset", async ({ page }) => {
  await page.route("**/vision-boxes.json", (r) => r.abort());
  await page.goto("./#lab-vision");
  await expect(
    page.getByRole("button", { name: "Retry observations" }),
  ).toBeVisible();
  await page.unroute("**/vision-boxes.json");
  await page.getByRole("button", { name: "Retry observations" }).click();
  await expect(page.getByLabel("Inspect track")).toBeVisible();
});
test("systems replay allows jumping and reversing real events", async ({
  page,
}) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Systems Replay a failure" }).click();
  const lab = page.getByRole("region", { name: "Systems playground" });
  await lab.getByRole("button", { name: /Late write rejected/ }).click();
  await expect(
    lab.getByRole("heading", { name: replay.events[5].label }),
  ).toBeVisible();
  await expect(lab).toContainText(replay.events[5].timestamp);
  await expect(lab.getByRole("button", { name: "Next event" })).toBeDisabled();
  await lab.getByRole("button", { name: "Previous event" }).click();
  await expect(lab).toContainText(replay.events[4].detail);
});
test("algorithms recompute endpoints, compare routes and show exploration order", async ({
  page,
}) => {
  await page.goto("./");
  await page.getByRole("link", { name: "Try a graph search" }).click();
  const lab = page.getByRole("region", { name: "Algorithms playground" });
  await lab.getByRole("button", { name: "Step search" }).click();
  await expect(lab.locator(".labReadout")).toContainText("Visited A");
  await lab.getByRole("button", { name: "Finish search" }).click();
  await expect(lab.locator(".labReadout")).toContainText(
    "Path A → B → G · cost 11",
  );
  await lab.getByLabel("Algorithm", { exact: true }).selectOption("Dijkstra");
  await expect(lab.locator(".labReadout")).toContainText("Visited —");
  await lab.getByRole("button", { name: "Finish search" }).click();
  await expect(lab.locator(".labReadout")).toContainText("cost 6");
  await lab.getByLabel("Start", { exact: true }).selectOption("G");
  await lab.getByRole("button", { name: "Step search" }).click();
  await expect(lab.locator(".labReadout")).toContainText("Path G · cost 0");
  await lab.locator("summary").click();
  await expect(lab.locator("details")).toContainText("DFS · G · cost 0");
});
for (const width of [320, 390, 768, 1280, 1440])
  test("open playground fits " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    for (const [name, label] of [
      ["Vision", "Follow a player"],
      ["Systems", "Replay a failure"],
      ["Algorithms", "Compare routes"],
    ]) {
      await page.getByRole("button", { name: name + " " + label }).click();
      await expect(
        page.getByRole("region", { name: name + " playground" }).locator("h3"),
      ).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  });
for (const scheme of ["dark", "light"] as const)
  test("playground accessibility in " + scheme, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
    await page.goto("./");
    for (const [name, label] of [
      ["Vision", "Follow a player"],
      ["Systems", "Replay a failure"],
      ["Algorithms", "Compare routes"],
    ]) {
      await page.getByRole("button", { name: name + " " + label }).click();
      await expect(
        page.getByRole("region", { name: name + " playground" }).locator("h3"),
      ).toBeVisible();
      const scan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        scan.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      ).toEqual([]);
    }
  });
test("homepage internship links reach the correct detailed roles", async ({
  page,
}) => {
  for (const [name, id] of [
    ["George Mason University", "george-mason"],
    ["Five to Flow", "five-to-flow"],
    ["Plateau Software Inc.", "plateau"],
  ]) {
    await page.goto("./");
    await page
      .locator(".experienceList")
      .getByRole("link", { name: new RegExp(name) })
      .click();
    await expect(page).toHaveURL(new RegExp("/experience/#" + id + "$"));
    await expect(page.locator("#" + id + " h2")).toHaveText(name);
  }
});
test("touch users can switch, operate and collapse the experiments", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  try {
    const page = await context.newPage();
    await page.goto(
      "http://127.0.0.1:4173" + (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/",
    );
    const open = async (name: string) =>
      page.getByRole("button", { name }).tap();
    await open("Vision Follow a player");
    await open("Play clip");
    await open("Pause clip");
    await open("Systems Replay a failure");
    await open("Next event");
    await expect(page.locator("#labWorkspace h3")).toHaveText("Worker A exits");
    await open("Algorithms Compare routes");
    await open("Finish search");
    await expect(page.locator("#labWorkspace .labReadout")).toContainText(
      "cost 11",
    );
    await open("Algorithms Compare routes");
    await expect(page.locator("#labWorkspace")).toBeHidden();
    await page.getByRole("link", { name: "Try a graph search" }).tap();
    await expect(page.locator("#labWorkspace h3")).toHaveText(
      "One graph, three searches",
    );
  } finally {
    await context.close();
  }
});
