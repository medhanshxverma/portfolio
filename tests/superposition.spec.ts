import { test, expect } from "@playwright/test";

test("research miniature loads only on activation and computes the split", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("./research/superposition/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Superposition",
  );
  const frame = page.locator(
    'iframe[title="Interactive two-step Bloch sphere"]',
  );
  await expect(frame).toHaveCount(0);
  expect(requests.some((url) => url.includes("/superposition/mini.html"))).toBe(
    false,
  );
  await page.getByRole("button", { name: /Open the Bloch miniature/ }).click();
  await expect(frame).toHaveCount(1);
  const miniature = page.frameLocator(
    'iframe[title="Interactive two-step Bloch sphere"]',
  );
  await expect(miniature.locator("output")).toContainText("28.07%");
  await miniature.locator("input").focus();
  await miniature.locator("input").press("End");
  await expect(miniature.locator("output")).toContainText("55.37%");
});
