import { defineConfig } from "@playwright/test";
const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  use: {
    baseURL: "http://127.0.0.1:4173" + prefix + "/",
    headless: true,
    viewport: { width: 1440, height: 960 },
    colorScheme: "light",
  },
  webServer: {
    command: "npm run preview",
    url: "http://127.0.0.1:4173" + prefix + "/",
    reuseExistingServer: !process.env.CI,
  },
  workers: 3,
  retries: 0,
  reporter: "list",
});
