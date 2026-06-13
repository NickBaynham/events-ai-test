import { test, expect, resolveFks, suffix } from "../lib/test";
import { ENTITIES } from "../lib/entities";
import { EntityFormPage } from "../pages/entity-form.page";

// Create-form client-side validation per entity. No record is ever submitted,
// so these tests make no database writes.
for (const cfg of ENTITIES.filter((c) => c.creatable !== false)) {
  test.describe(`${cfg.name} create-form validation`, () => {
    if (cfg.required.length > 0) {
      test("Submit is disabled on an empty form", async ({ page }) => {
        const form = new EntityFormPage(page, cfg);
        await form.openCreate();
        await expect(form.submitButton()).toBeDisabled();
      });
    } else {
      test("Submit is enabled (entity has no required fields)", async ({ page }) => {
        const form = new EntityFormPage(page, cfg);
        await form.openCreate();
        await expect(form.submitButton()).toBeEnabled();
      });
    }

    if (cfg.required.length > 0) {
      test("Submit enables once every required field is valid", async ({ page, request }, testInfo) => {
        const form = new EntityFormPage(page, cfg);
        await form.openCreate();
        const fkIds = await resolveFks(request, cfg);
        await form.fillValid(suffix(testInfo), fkIds);
        await expect(form.submitButton()).toBeEnabled();
      });
    }

    if (cfg.invalid) {
      test(`Submit stays disabled with an invalid ${cfg.invalid.label}`, async ({ page, request }, testInfo) => {
        const form = new EntityFormPage(page, cfg);
        await form.openCreate();
        const fkIds = await resolveFks(request, cfg);
        await form.fillValid(suffix(testInfo), fkIds);
        await form.fillField(cfg.invalid!.label, cfg.invalid!.value);
        await expect(form.submitButton()).toBeDisabled();
      });
    }
  });
}
