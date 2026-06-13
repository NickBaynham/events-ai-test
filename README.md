# events-ai-test

A Test Commander quality assessment of the **events** application — a FastAPI + MongoDB
events API with an Angular admin UI, generated from a schema-to-REST framework. This
repository is the *output* of running Test Commander against the live application, not the
Test Commander source.

## Contents

| Path | What |
| --- | --- |
| [`QUALITY-REPORT.md`](QUALITY-REPORT.md) | Comprehensive quality report: verdict, scope, coverage, results by area, defects, recommendations. |
| [`DEFECT-HANDOFF.md`](DEFECT-HANDOFF.md) | Developer-ready reproduction and remediation for each confirmed defect. |
| `automation/` | Runnable PyTest API regression suite (standard library only, no dependencies). |
| `ui-tests/` | Runnable Playwright UI suite (41 tests) across all eight entities — full CRUD plus validation. See [`ui-tests/README.md`](ui-tests/README.md). |
| `tests/` | Generated Playwright/TypeScript scaffolds — a traceability skeleton, not runnable as-is. |
| `.test-commander/` | The Test Commander workspace: product knowledge, requirements, exploration charters and sessions, BDD, run records, and evidence. |

## Headline result

Quality gate: **FAIL**. Field-level validation is enforced correctly, but every
higher-order guarantee (authentication, credential protection, uniqueness, referential
integrity, declared operation scope) is missing. Six confirmed defects, two of them
release-blocking security issues, traced to a single root cause in the schema-driven
generator. See [`QUALITY-REPORT.md`](QUALITY-REPORT.md).

## Running the regression suite

Start the events backend (it listens on `http://127.0.0.1:5500`), then:

```sh
EVENTS_BASE_URL=http://127.0.0.1:5500 python -m pytest automation -v
```

Last run: 10 passed / 6 failed. The 10 passing tests guard the working field validation;
the 6 failing tests are the confirmed defects and flip to passing as each is fixed. The
suite is non-destructive — records it creates are deleted on teardown.
