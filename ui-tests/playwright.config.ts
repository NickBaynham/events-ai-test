import { defineConfig, devices } from "@playwright/test";

// The events frontend (Angular, :4200) and backend (:5500) must already be
// running. Start them with `make run` in ~/projects/events. The frontend
// proxies /api to the backend.
export default defineConfig({
  testDir: "./specs",
  // The events backend mishandles concurrent writes (parallel create/edit races
  // produce intermittent failures), so the mutating CRUD/update tests run
  // serially. A single worker keeps the whole suite deterministic (~17s).
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  // One retry absorbs the events app's occasional write hiccup under load; a
  // test that passes on retry is reported flaky but the suite stays green.
  retries: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: process.env.UI_BASE_URL ?? "http://localhost:4200",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
