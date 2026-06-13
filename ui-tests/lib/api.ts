import { type APIRequestContext, expect } from "@playwright/test";

// Direct backend access for foreign-key resolution, record lookup, and cleanup.
// The UI suite drives the browser for behavior; the API is the oracle and the
// reliable teardown path (the UI hides delete for read-only entities).
export const EVENTS_BASE_URL = process.env.EVENTS_BASE_URL ?? "http://127.0.0.1:5500";

function records(body: unknown): Record<string, unknown>[] {
  const data = (body as { data?: unknown })?.data;
  return Array.isArray(data) ? (data as Record<string, unknown>[]) : [];
}

export function idOf(rec: Record<string, unknown> | undefined): string | undefined {
  if (!rec) return undefined;
  return (rec.id as string) ?? (rec._id as string);
}

export async function firstId(request: APIRequestContext, entity: string): Promise<string> {
  const res = await request.get(`${EVENTS_BASE_URL}/api/${entity}`);
  expect(res.ok(), `GET /api/${entity}`).toBeTruthy();
  const id = idOf(records(await res.json())[0]);
  expect(id, `expected at least one ${entity}`).toBeTruthy();
  return id as string;
}

export async function count(request: APIRequestContext, entity: string): Promise<number> {
  const res = await request.get(`${EVENTS_BASE_URL}/api/${entity}`);
  return records(await res.json()).length;
}

export async function allIds(request: APIRequestContext, entity: string): Promise<string[]> {
  const res = await request.get(`${EVENTS_BASE_URL}/api/${entity}`);
  return records(await res.json()).map((r) => idOf(r)!).filter(Boolean);
}

/** Create a record directly via the API. Returns its id. */
export async function createViaApi(
  request: APIRequestContext,
  entity: string,
  body: Record<string, unknown>,
): Promise<string> {
  const res = await request.post(`${EVENTS_BASE_URL}/api/${entity}`, { data: body });
  const json = await res.json();
  const data = (json as { data?: unknown }).data;
  const rec = Array.isArray(data) ? data[0] : data;
  const id = idOf(rec as Record<string, unknown>);
  expect(id, `created ${entity}`).toBeTruthy();
  return id as string;
}

/** Find a record by an exact field match. Returns its id, or undefined. */
export async function findByField(
  request: APIRequestContext,
  entity: string,
  field: string,
  value: string,
): Promise<string | undefined> {
  const res = await request.get(`${EVENTS_BASE_URL}/api/${entity}`);
  const rec = records(await res.json()).find((r) => String(r[field]) === value);
  return idOf(rec);
}

export async function getField(
  request: APIRequestContext,
  entity: string,
  id: string,
  field: string,
): Promise<unknown> {
  const res = await request.get(`${EVENTS_BASE_URL}/api/${entity}/${id}`);
  const body = await res.json();
  const data = (body as { data?: unknown }).data;
  const rec = Array.isArray(data) ? data[0] : data;
  return (rec as Record<string, unknown>)?.[field];
}

export async function deleteById(
  request: APIRequestContext,
  entity: string,
  id: string,
): Promise<void> {
  await request.delete(`${EVENTS_BASE_URL}/api/${entity}/${id}`);
}
