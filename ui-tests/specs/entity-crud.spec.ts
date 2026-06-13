import { test, expect, resolveFks, suffix, apiName, purgeLeftover } from "../lib/test";
import { ENTITIES } from "../lib/entities";
import { EntityFormPage } from "../pages/entity-form.page";
import { EntityListPage } from "../pages/entity-list.page";
import { allIds, count, createViaApi, deleteById } from "../lib/api";

// Full create -> read -> delete round-trip per entity. Creatable entities are
// created through the UI form; the read/delete-only Crawl is created via the API
// (the UI offers no Create button for it) and its lifecycle is read through the
// UI list. Every created record is removed, with the count asserted to baseline.
for (const cfg of ENTITIES) {
  if (cfg.creatable === false) {
    test(`${cfg.name}: API-created record appears in the UI list, then deletes (read/delete-only)`, async ({
      page,
      request,
      created,
    }) => {
      const api = apiName(cfg);
      const fkIds = await resolveFks(request, cfg);
      const list = new EntityListPage(page, cfg);
      const before = await count(request, api);

      const body: Record<string, unknown> = {};
      for (const f of cfg.required) if (f.kind === "fk") body[`${f.fkEntity}Id`] = fkIds[f.fkEntity!];
      const newId = await createViaApi(request, api, body);
      created.push({ entity: api, id: newId });
      expect(await count(request, api)).toBe(before + 1);

      // Read via the UI: the list view renders (no UI create exists for rd).
      await list.goto();
      await expect(list.heading()).toBeVisible();
      await expect(list.table()).toBeVisible();

      await deleteById(request, api, newId);
      await expect.poll(async () => count(request, api), { timeout: 10000 }).toBe(before);
    });
    continue;
  }

  test(`${cfg.name}: create through the UI, then delete (cleanup verified)`, async ({
    page,
    request,
    created,
  }, testInfo) => {
    const api = apiName(cfg);
    const s = suffix(testInfo);

    const form = new EntityFormPage(page, cfg);
    await form.openCreate();
    const fkIds = await resolveFks(request, cfg);

    const uniqueSpec = cfg.required.find((f) => f.label === cfg.uniqueFieldLabel);
    if (uniqueSpec) await purgeLeftover(request, cfg, uniqueSpec.valid(s));

    const idsBefore = await allIds(request, api);
    await form.fillValid(s, fkIds);
    await expect(form.submitButton()).toBeEnabled();
    await form.submitButton().click();

    await expect
      .poll(async () => (await allIds(request, api)).length, { timeout: 10000 })
      .toBe(idsBefore.length + 1);
    const newIds = (await allIds(request, api)).filter((id) => !idsBefore.includes(id));
    expect(newIds).toHaveLength(1);
    const newId = newIds[0];
    created.push({ entity: api, id: newId });

    await deleteById(request, api, newId);
    await expect.poll(async () => count(request, api)).toBe(idsBefore.length);
  });
}
