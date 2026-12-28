import { defineConfig } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_PREVIEW ?? "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: process.env.PLAYWRIGHT_PREVIEW
    ? undefined
    : {
        command: "npm start -- --hostname 127.0.0.1 --port 3100",
        url: baseURL,
      },
});
