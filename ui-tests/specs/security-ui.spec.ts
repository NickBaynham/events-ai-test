import { test, expect } from "../lib/test";
import { ENTITIES } from "../lib/entities";
import { EntityListPage } from "../pages/entity-list.page";

const userCfg = ENTITIES.find((c) => c.name === "User")!;

test("the user table does not expose a password column", async ({ page }) => {
  // The API serializes a password field on every user (CH-001 / REQ-013); the
  // UI hides it. This guards the UI side: no password column.
  const list = new EntityListPage(page, userCfg);
  await list.goto();
  const headers = (await list.columnHeaders()).map((h) => h.toLowerCase());
  expect(headers).not.toContain("password");
});

test("the User row offers no Delete action (UI honors the rcu operation set)", async ({ page }) => {
  // Notable contrast with the API, which wrongly allows DELETE on User
  // (QUALITY-REPORT.md REQ-007): the UI correctly omits the delete control.
  const list = new EntityListPage(page, userCfg);
  await list.goto();
  const firstRow = page.locator("tbody tr").first();
  await expect(firstRow.getByRole("button", { name: "Edit" })).toBeVisible();
  await expect(firstRow.getByRole("button", { name: "Delete" })).toHaveCount(0);
});
