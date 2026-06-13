import { test as base, type APIRequestContext } from "@playwright/test";
import { type EntityCfg } from "./entities";
import { deleteById, findByField, firstId } from "./api";

interface Created {
  entity: string;
  id: string;
}

// Extends the base test with an auto-cleanup list: anything pushed here is
// deleted via the API on teardown, regardless of assertion outcome. This keeps
// the live database at its baseline even when a test fails mid-flow.
export const test = base.extend<{ created: Created[] }>({
  created: async ({ request }, use) => {
    const items: Created[] = [];
    await use(items);
    for (const { entity, id } of items) {
      await deleteById(request, entity, id);
    }
  },
});

export { expect } from "@playwright/test";

/** Resolve one real id per distinct foreign key the entity requires. */
export async function resolveFks(
  request: APIRequestContext,
  cfg: EntityCfg,
): Promise<Record<string, string>> {
  const map: Record<string, string> = {};
  for (const field of cfg.required) {
    if (field.kind === "fk" && field.fkEntity && !(field.fkEntity in map)) {
      map[field.fkEntity] = await firstId(request, field.fkEntity);
    }
  }
  return map;
}

/** Short, per-test-unique, alphanumeric suffix for generated values. */
export function suffix(testInfo: { workerIndex: number; line: number }): string {
  return `${testInfo.workerIndex}x${testInfo.line}`;
}

export function apiName(cfg: EntityCfg): string {
  return cfg.name.toLowerCase();
}

/** Delete any leftover record with this unique value (self-heal across runs). */
export async function purgeLeftover(
  request: APIRequestContext,
  cfg: EntityCfg,
  value: string,
): Promise<void> {
  const id = await findByField(request, apiName(cfg), cfg.uniqueField, value);
  if (id) await deleteById(request, apiName(cfg), id);
}
