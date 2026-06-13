import { test, expect, resolveFks, suffix, apiName, purgeLeftover } from "../lib/test";
import { ENTITIES } from "../lib/entities";
import { EntityFormPage } from "../pages/entity-form.page";
import { findByField, getField } from "../lib/api";

// Update flow: create through the UI, open the record's edit form, change one
// field, verify via the API, then clean up. The edit form is reached by its
// canonical URL (/entity/<Name>/<id>/edit) rather than by scanning the list,
// which this app does not render reliably.
for (const cfg of ENTITIES.filter((c) => c.update && c.uniqueFieldLabel)) {
  const upd = cfg.update!;
  test(`${cfg.name}: edit ${upd.apiField} through the UI`, async ({ page, request, created }, testInfo) => {
    const api = apiName(cfg);
    const s = suffix(testInfo);

    const form = new EntityFormPage(page, cfg);
    await form.openCreate();
    const fkIds = await resolveFks(request, cfg);
    const uniqueSpec = cfg.required.find((f) => f.label === cfg.uniqueFieldLabel)!;
    await purgeLeftover(request, cfg, uniqueSpec.valid(s));

    const used = await form.fillValid(s, fkIds);
    const uniqueValue = used[cfg.uniqueFieldLabel!];
    await form.submitButton().click();

    let newId: string | undefined;
    await expect
      .poll(
        async () => {
          newId = await findByField(request, api, cfg.uniqueField, uniqueValue);
          return Boolean(newId);
        },
        { timeout: 10000 },
      )
      .toBe(true);
    created.push({ entity: api, id: newId! });

    // Open the record's edit form directly by id.
    await page.goto(`${cfg.route}/${newId}/edit`);

    // The edit form loads blank (it does not pre-populate existing values), so
    // re-enter every required field, then apply the change. Use a distinct
    // suffix so re-entered unique fields do not collide with the record's own
    // values (TagAffinity's composite-unique check flags an exact re-entry).
    const editForm = new EntityFormPage(page, cfg);
    await editForm.fillValid(`${s}e`, fkIds);
    await editForm.fillControl(upd.kind, upd.label, upd.value);
    await expect(editForm.submitButton()).toBeEnabled();
    await editForm.submitButton().click();

    // Verify the change landed.
    await expect
      .poll(async () => String(await getField(request, api, newId!, upd.apiField)), { timeout: 10000 })
      .toBe(upd.value);
  });
}
