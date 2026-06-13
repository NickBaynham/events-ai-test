# EventMan -- Quality Report

Comprehensive quality assessment of the EventMan application as tested on 2026-06-13.
System under test: backend `http://127.0.0.1:5500` (FastAPI + MongoDB), frontend
`http://localhost:4200` (Angular). This report synthesizes every testing activity in the
`.test-commander/` workspace; the machine-generated fact sheet is at
`.test-commander/quality-report/current-quality-report.md`, and the actionable defect
list is in `DEFECT-HANDOFF.md`.

## 1. Verdict

**Quality gate: FAIL.** Release is not recommended.

- Automated regression: **10 passed / 6 failed** (pass rate 0.62; threshold 1.0).
- 6 dynamically confirmed defects, **2 release-blocking security issues**, plus 3
  supplementary static code-review findings (S2/S5/S6).
- Field-level validation is complete and correct; every higher-order guarantee
  (authentication, credential protection, uniqueness, referential integrity, operation
  scope) is missing.

## 2. Scope

### Tested (the built surface)
The running system is the auto-generated CRUD API and admin UI over 8 entities (Account,
User, Profile, TagAffinity, Event, UserEvent, Url, Crawl) plus `/api/metadata`. This
report covers:

- Field validation (type, range, enum, regex, length, required) across entities
- Uniqueness constraints declared in `/api/metadata`
- Referential integrity of required ObjectId relationships
- Per-entity operation scope (declared `operations`, e.g. User `rcu`, Crawl `rd`)
- Authentication and credential handling at API and UI layers
- Response shape and payload size

### Not tested (out of current scope)
Much of the EventMan specification describes functionality that is not yet built and was
therefore not exercised: the AI recommender / tag-matching engine (REQ-001/002/003), the
crawling and event-extraction pipeline (REQ-019..023), subscription/usage tracking
(REQ-029/030), and the multi-step user/profile/crawl/search workflows (REQ-031..033).
Authentication behavior beyond "is it enforced" could not be tested because no auth layer
exists. These are tracked as requirements with seeded test ideas, ready to test once
implemented.

## 3. Method

A full requirements-to-evidence pipeline was executed:

1. **Knowledge** -- ingested 5 sources (OpenAPI spec, live API recordings, application
   code, existing tests, design docs) into a product-knowledge model. `/api/metadata`
   proved the authoritative model (field constraints, uniqueness, relationships).
2. **Requirements** -- converted the EventMan planning document into 33 structured,
   reviewed requirements (`REQ-001..033`).
3. **Exploration** -- 3 charter-based live sessions (CH-001 auth/credentials, CH-002 user
   CRUD/validation, CH-003 untested entities/relationships) driven against the running
   app via Playwright MCP and direct API probing, with screenshot and response-body
   evidence.
4. **Specification** -- BDD scenarios (auto-generated scaffolds plus a curated,
   behavior-level feature) capturing intended behavior.
5. **Automation** -- a runnable PyTest API suite reproducing every finding, plus
   generated Playwright/TypeScript scaffolds for traceability.
6. **Static review** -- an automated security review of the ingested backend source,
   cross-checked against the dynamic findings (see section 6.1).
7. **Reporting** -- run record, quality report, and quality-gate verdict.

## 4. Coverage

| Dimension | Count | Notes |
| --- | --- | --- |
| Requirements inventoried | 33 | reviewed; 0 open questions outstanding |
| Test-idea seeds | 33 | 100% of requirements seeded |
| BDD features (generated) | 29 | traceability scaffolds |
| Curated BDD feature | 1 | 10 behavior-level scenarios for the confirmed findings |
| Exploration charters / sessions | 3 / 3 | live, evidence-backed |
| Automated API tests (runnable) | 16 | 10 pass, 6 fail (`automation/`) |
| Automated UI tests (runnable) | 41 | all pass; Playwright across all 8 entities (`ui-tests/`) |
| Requirements with automated coverage | 6 | REQ-007, 009, 013, 016, 018, 027 |
| TS scaffold specs | 29 | structure/traceability only, not runnable |

Automated coverage is deliberately concentrated on the **built and risk-bearing** surface
(validation, integrity, access control). The remaining requirements describe unbuilt
features and are seeded but not yet automatable.

## 5. Results by area

### 5.1 Field validation -- PASS (10/10)
The strongest area. The API returns precise `422` errors for every out-of-range,
malformed, or missing-required value, verified across User, Event, TagAffinity, and
UserEvent: netWorth (0..10,000,000), gender enum, username length (3..50), email regex,
password min length, affinity (-100..100), rating (1..5), cost >= 0. These are reliable
and should be protected by the regression suite. Caveat (static): the email regex leaves
the dot unescaped (`[a-zA-Z0-9.-]+.[a-zA-Z]{2,}`) so it is more permissive than intended,
and the Url pattern (`main.url`, `[^s]+`) is malformed; see static finding S2.

### 5.2 Authentication and credentials -- FAIL (2 critical)
- **No authentication at any layer** (REQ-027). All `/api/*` reads return 200 without an
  Authorization header; the admin dashboard loads with no login gate.
- **Password exposed and unhashed** (REQ-013). `GET /api/user` returns a `password` field
  for every record; code stores it unhashed; a hardcoded `user`/`pass` backdoor exists in
  the auth provider (dormant, no route reaches it).

### 5.3 Data integrity -- FAIL (2 high)
- **Uniqueness not enforced** (REQ-009). Duplicate username accepted on create.
- **Referential integrity not enforced** (REQ-016). Records referencing non-existent
  parents (Profile->User, UserEvent->User/Event) are accepted, producing orphans.

### 5.4 Operation scope -- FAIL (1 medium)
- **Declared operations ignored** (REQ-007). `DELETE` on User (`rcu`) and `POST` on Crawl
  (`rd`) both succeed despite the model forbidding them.

### 5.5 Performance -- 1 medium
- **Response bloat** (REQ-013). The masked password is ~50,193 zero-chars per record; the
  `GET /api/user` response is roughly 20 MB of filler. Resolved by excluding the field.

## 6. Defect summary

| # | Severity | REQ | Defect | Automated check |
| --- | --- | --- | --- | --- |
| 1 | CRITICAL | REQ-027 | No authentication | `test_reads_require_authentication` |
| 2 | CRITICAL | REQ-013 | Password exposed/unhashed | `test_user_response_excludes_password` |
| 3 | HIGH | REQ-009 | Uniqueness not enforced | `test_duplicate_username_rejected` |
| 4 | HIGH | REQ-016 | Referential integrity not enforced | `test_profile_with_missing_user_rejected`, `test_userevent_with_missing_refs_rejected` |
| 5 | MEDIUM | REQ-007 | Operation scope not enforced | `test_create_refused_for_read_delete_entity` |
| 6 | MEDIUM | REQ-013 | Response bloat from masking | (observed; see CH-001 evidence) |

Full reproduction steps and remediation are in `DEFECT-HANDOFF.md`.

### 6.1 Supplementary static code-review findings

An automated static review of the ingested backend source surfaced three issues beyond
the dynamically confirmed defects above. These are reported from code inspection; where a
dynamic check was attempted, the result is noted.

| ID | Severity | File | Finding | Dynamic status |
| --- | --- | --- | --- | --- |
| S2 | MEDIUM | `models/user_model.py` | Weak validators: email regex dot unescaped (over-permissive); Url pattern (`main.url`, `[^s]+`) malformed | Email rejects obvious bad input (passes), but the pattern is too loose; not separately exploited |
| S5 | HIGH | `routers/endpoint_handlers.py` | FK `?view=` expansion calls `model_dump()` on the related entity, which includes `password`; a request can ask to expand a parent entity's fields with no allowlist | Static-credible; dynamic verification inconclusive -- sampled Profile records are orphans (`{exists:false}`) so the FK never resolved. Needs a Profile with a resolvable `userId` to confirm a password leak via expansion. |
| S6 | MEDIUM | `routers/endpoint_handlers.py` | Information disclosure: raw `str(e)` from broad `except Exception` is interpolated into client-facing notifications | Not separately exercised |

S5 is the most important: combined with Defect 2 (password serialized) it is a second
path by which a related entity's password could reach a client. It should be fixed with a
per-model expandable-field allowlist that excludes secrets, independent of the Defect 2
serializer fix. The S5/S6 code paths and S2 patterns are confirmed present in the source;
remediation guidance matches the suggestions in the security review.

## 7. Root-cause assessment [interpretation]

All six defects trace to one cause: the schema-driven generator that builds models and
routes from `/api/metadata` enforces **field-level** constraints faithfully but ignores
**higher-order** constraints -- uniqueness, referential integrity, operation scope, and
credential serialization/auth. This is encouraging for remediation: a focused change at
the generator/model layer, rather than six independent fixes, addresses most of the list.

## 8. Risk assessment

- **Security (critical).** With no authentication and credentials in responses, any client
  on the network can read and modify all data. This is the dominant release risk.
- **Data quality (high).** Without uniqueness or referential integrity, the dataset will
  accumulate duplicates and orphans that corrupt the eventual recommender's inputs.
- **Coverage gap (informational).** The recommender, crawling pipeline, and user workflows
  are unbuilt and untested; quality there is unknown and out of scope for this pass.

## 9. Recommendations

1. Block release until the two security defects (REQ-013, REQ-027) are fixed.
2. Enforce uniqueness and referential integrity at the generator/model layer
   (REQ-009/016); add MongoDB unique indexes and pre-write reference checks.
3. Enforce the declared `operations` set per entity (REQ-007).
4. Re-run `automation/` after each fix; target 16 passed and a quality-gate PASS.
5. As the recommender, crawling, and workflow features are built, promote their seeded
   test ideas to charters and automated tests.

## 10. Evidence and traceability

| Artifact | Location |
| --- | --- |
| Machine fact sheet | `.test-commander/quality-report/current-quality-report.md` |
| Defect handoff | `DEFECT-HANDOFF.md` |
| Automated API suite | `automation/` |
| Automated UI suite | `ui-tests/` (Playwright, all 8 entities, full CRUD) |
| Run record | `.test-commander/runs/RUN-20260613-020000/` |
| Exploration sessions | `.test-commander/sessions/SESS-20260613-079/090/100.md` |
| Screenshots / response bodies | `.test-commander/evidence/` |
| Requirements + review | `.test-commander/requirements/` |
| Requirements-to-test map | `.test-commander/traceability/requirements-map.md` |

## 11. Sign-off

Prepared by the Test Commander quality pass. The findings are reproducible against the
running system and backed by an executable suite. Recommended release status: **DO NOT
SHIP** until the two critical security defects are resolved and the quality gate passes.
