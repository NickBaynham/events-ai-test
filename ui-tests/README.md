# events UI tests

Hand-authored, data-driven Playwright suite for the events Angular admin app (`:4200`).
Real, executing UI tests across all eight entities — not the non-runnable scaffolds under
`../tests/`. The API-level suite lives in `../automation/`.

## Prerequisites

The events stack must be running (`make run` in `~/projects/events`): frontend on
`http://localhost:4200`, backend on `http://127.0.0.1:5500`. Chromium is provided by
Playwright.

## Run

```sh
cd ui-tests
npm install            # first time only
npm test               # 41 tests, ~17s
npm run test:headed    # watch it drive a real browser
npm run report         # open the HTML report
```

Override targets with `UI_BASE_URL` (frontend) and `EVENTS_BASE_URL` (backend).

## Coverage (41 tests)

Driven from `lib/entities.ts`, a config derived from `/api/metadata` and verified against
the live forms. Covers all eight entities: Account, User, Profile, TagAffinity, Event,
UserEvent, Url, Crawl.

- `specs/dashboard.spec.ts` — dashboard loads with no auth gate, all eight management
  cards, the connected database.
- `specs/entity-smoke.spec.ts` — each card opens its list (heading, table, Create button);
  Crawl correctly shows no Create button (it is read/delete-only).
- `specs/entity-validation.spec.ts` — create-form client-side validation per entity:
  Submit disabled on an empty form, enabled once required fields are valid, and disabled
  again on an invalid field. No submissions, so no writes.
- `specs/entity-crud.spec.ts` — create -> read -> delete round-trip per entity. Creatable
  entities are created through the UI form; Crawl is created via the API (no UI create)
  and read through the UI. Every record is removed and the count asserted to baseline.
- `specs/entity-update.spec.ts` — edit a field through the UI for User, Profile,
  TagAffinity, and Event; the change is verified via the API.
- `specs/security-ui.spec.ts` — the user table exposes no password column, and the User
  row offers no Delete action (the UI honors the `rcu` operation set the API ignores).

## Notes on the app under test

The suite surfaced several behaviors of the events app, handled here and worth knowing:
the edit form loads blank (no pre-population); number inputs are unlabelled spinbuttons;
the `Url` validator is the anchored `main.url` pattern; Crawl has no UI create; and the
backend mishandles concurrent writes, so the suite runs single-worker with one retry.

## Test-data safety

Every created record is deleted on teardown via an auto-cleanup fixture, and entity counts
are verified back to baseline. Validation tests never submit. Foreign-key and account ids
are read live, never hardcoded.
