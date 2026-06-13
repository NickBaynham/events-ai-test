import { test, expect } from "@playwright/test";
import { DashboardPage } from "../pages/dashboard.page";

test.describe("Events dashboard", () => {
  test("loads directly with no authentication gate", async ({ page }) => {
    // Documents the CH-001 finding at the UI layer: the admin dashboard is
    // reachable without any login. This test passes against the current build
    // precisely because authentication is not enforced (see QUALITY-REPORT.md,
    // REQ-027). If a login gate is added, this assertion should be inverted.
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    await expect(page).toHaveURL(/\/$/);
    await expect(dashboard.heading()).toBeVisible();
    await expect(dashboard.passwordField()).toHaveCount(0);
  });

  test("shows management cards for all eight entities", async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    for (const label of DashboardPage.MANAGE_BUTTONS) {
      await expect(dashboard.manageButton(label)).toBeVisible();
    }
  });

  test("reports the connected MongoDB database", async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    await expect(dashboard.databaseInfo()).toBeVisible();
  });
});
