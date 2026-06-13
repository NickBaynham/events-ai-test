import { test, expect } from "../lib/test";
import { ENTITIES } from "../lib/entities";
import { DashboardPage } from "../pages/dashboard.page";
import { EntityListPage } from "../pages/entity-list.page";

// One list-smoke test per entity: the dashboard card opens the entity list,
// which renders its heading, a data table, and a Create button.
for (const cfg of ENTITIES) {
  test(`${cfg.name}: dashboard card opens a populated list view`, async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    await dashboard.manageButton(cfg.card).click();
    await expect(page).toHaveURL(new RegExp(`${cfg.route}$`));

    const list = new EntityListPage(page, cfg);
    await expect(list.heading()).toBeVisible();
    await expect(list.table()).toBeVisible();
    if (cfg.creatable === false) {
      // Crawl is read/delete-only: the UI correctly omits the Create button.
      await expect(list.createButton()).toHaveCount(0);
    } else {
      await expect(list.createButton()).toBeVisible();
    }
  });
}
