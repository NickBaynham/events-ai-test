# EventMan -- Defect Handoff

Prepared for the EventMan development team. Findings are from a quality pass against the
running application (backend `http://127.0.0.1:5500`, frontend `http://localhost:4200`)
on 2026-06-13, combining code review, live API exploration, and an automated regression
suite. Every defect below is reproduced against the live system and backed by an
executable test.

## Executive summary

The API enforces **field-level** validation correctly and completely. It does **not**
enforce any **higher-order** guarantee: authentication, credential protection,
uniqueness, referential integrity, or the per-entity operation scope declared in
`/api/metadata`.

- 6 confirmed defects; 2 are release-blocking security issues.
- Automated suite: **10 passed / 6 failed** (`automation/`). Quality gate: **FAIL**.
- Single dominant root cause: the schema-driven router/model generator honors field
  constraints but skips cross-record, access-control, and capability constraints.
  One fix at the generator layer resolves most of the list.

## What is working (do not regress)

Field validation is excellent and should be preserved. Across User, Event, TagAffinity,
and UserEvent, the API returns precise `422` errors for every out-of-range, malformed,
or missing-required value: netWorth range (0..10,000,000), gender enum, username length
(3..50), email regex, password min length, affinity (-100..100), rating (1..5), cost >= 0.
All 10 validation tests pass.

## Severity-ranked defects

| # | Severity | Requirement | Defect |
| --- | --- | --- | --- |
| 1 | CRITICAL | REQ-027 | No authentication at any layer |
| 2 | CRITICAL | REQ-013 | Password field returned in API responses (and stored unhashed) |
| 3 | HIGH | REQ-009 | Uniqueness constraints not enforced |
| 4 | HIGH | REQ-016 | Referential integrity not enforced |
| 5 | MEDIUM | REQ-007 | Declared per-entity operation scope not enforced |
| 6 | MEDIUM | REQ-013 | Response bloat from password masking (~20 MB per user list) |

---

### Defect 1 -- No authentication (CRITICAL, REQ-024/REQ-027)

**Observed.** Every `/api/*` read returns `200` with no `Authorization` header. The
frontend at `http://localhost:4200/` loads the full admin dashboard (all 8 entities)
with no login screen.

**Reproduce.**
```
curl http://127.0.0.1:5500/api/user      # 200, full user list, no auth
open  http://localhost:4200/             # admin dashboard, no login gate
```

**Impact.** All data is world-readable, including the password field (Defect 2).
REQ-024 (events scoped to the authenticated user) and REQ-027 (verify token on every
request) are entirely unmet. The spec itself calls for JWT or session auth.

**Recommended fix.** Add the authentication layer the spec describes (session/cookie or
JWT), require it on all data routes, and scope reads to the authenticated user. Note the
code already contains `services/auth/cookies/redis_provider.py` but no auth route is
wired into the generated router.

**Evidence.** `.test-commander/evidence/screenshots/EV-101-dashboard-no-login.png`;
exploration session SESS-20260613-079; test `test_reads_require_authentication`.

---

### Defect 2 -- Password exposed and unhashed (CRITICAL, REQ-013)

**Observed.** `GET /api/user` serializes a `password` field for every record. The value
is masked to zeros in the response, but the field is present (server-exposed; the UI
merely hides the column). Separately, code review found the password is stored
**unhashed** (`app/models/user_model.py` -- `password: str = Field(..., min_length=8)`),
and `app/services/auth/cookies/redis_provider.py:93` contains a hardcoded credential
check (`username == "user" and password == "pass"`).

**Reproduce.**
```
curl http://127.0.0.1:5500/api/user | python3 -c "import sys,json; \
print('password' in json.load(sys.stdin)['data'][0])"   # True
```

**Impact.** Credential exposure in API responses, logs, and proxies. Unhashed storage
means a database read discloses all passwords. The hardcoded backdoor is dormant (no auth
route reaches it) but must be removed before auth is enabled.

**Recommended fix.** Exclude `password` from all read serializers (a dedicated
`UserRead`/response schema, never the storage model). Hash with bcrypt/argon2 on write.
Remove the hardcoded credential check.

**Evidence.** `EV-102-user-password-field` screenshot; saved body
`.test-commander/evidence/CH-001-user-response.json`; test
`test_user_response_excludes_password`.

---

### Defect 3 -- Uniqueness not enforced (HIGH, REQ-009)

**Observed.** `POST /api/user` with a username that already exists (everything else valid)
returns `200` and creates a second record. After the call two users share the username.
The metadata declares `uniques: [['username'], ['email']]`.

**Reproduce.** POST two users with the same `username` and distinct `email`; both succeed.
Confirmed live: created a duplicate of an existing username, then deleted it.

**Impact.** Duplicate identities; downstream lookups by username/email become ambiguous.
Likely affects every declared unique (User username/email, Profile `name+userId`,
TagAffinity `profileId+tag`).

**Recommended fix.** Enforce declared uniques at create/update -- ideally a unique index
in MongoDB plus a pre-write check that returns `409 Conflict`.

**Evidence.** Exploration session SESS-20260613-090; test `test_duplicate_username_rejected`.

---

### Defect 4 -- Referential integrity not enforced (HIGH, REQ-016)

**Observed.** `POST /api/profile` with `userId = "000000000000000000000000"` (a
well-formed ObjectId for a non-existent user) returns `200` and creates an orphan.
`POST /api/userevent` with non-existent `userId` and `eventId` likewise returns `200`.

**Reproduce.** POST any child entity with a required ObjectId reference set to a
non-existent id; it is accepted.

**Impact.** Orphan records across required relationships (Profile->User, TagAffinity->
Profile, UserEvent->User/Event, Crawl->Url). Breaks joins and the recommender's
profile/event/tag graph.

**Recommended fix.** Validate that each required ObjectId reference resolves to an
existing parent before create/update; return `422` otherwise.

**Evidence.** Exploration session SESS-20260613-100; tests
`test_profile_with_missing_user_rejected`, `test_userevent_with_missing_refs_rejected`.

---

### Defect 5 -- Operation scope not enforced (MEDIUM, REQ-007)

**Observed.** The metadata declares per-entity `operations` (User `rcu` = read/create/
update, Crawl `rd` = read/delete). The generated router ignores these: `DELETE /api/user/
{id}` returns `200` and deletes; `POST /api/crawl` returns `200` and creates.

**Reproduce.** `DELETE /api/user/<id>` succeeds; `POST /api/crawl` with a valid `urlId`
succeeds.

**Impact.** Operations the data model marks unsupported are fully available, defeating the
intended capability model.

**Recommended fix.** Gate generated routes by the entity's declared `operations` set;
return `405 Method Not Allowed` for operations outside it.

**Evidence.** Sessions SESS-20260613-090/100; test
`test_create_refused_for_read_delete_entity`.

---

### Defect 6 -- Response bloat from password masking (MEDIUM, REQ-013)

**Observed.** The masked password value is ~50,193 characters of zeros per record. Across
470 users the single `GET /api/user` response is roughly 20 MB of masking filler.

**Impact.** Bandwidth and latency cost on every list call; grows linearly with user count.

**Recommended fix.** Resolved by Defect 2's fix -- omit the field rather than mask it.

**Evidence.** Saved body `.test-commander/evidence/CH-001-user-response.json`.

---

## Reproduction harness

A runnable, dependency-free (stdlib `urllib`) PyTest suite reproduces every defect and
guards the working validation.

```
# 1. Start the stack:
( cd ~/projects/events && make run )

# 2. Run the suite (any pytest):
EVENTS_BASE_URL=http://127.0.0.1:5500 python -m pytest automation -v
```

- Expected today: **10 passed, 6 failed** (`--runxfail`), or **10 passed, 6 xfailed**
  without it. Each failing test is one defect above and is tagged with its `REQ-ID`.
- As each defect is fixed, its test flips from fail to pass -- the suite is the
  acceptance check for the fixes.
- The suite is non-destructive: any record a test creates is deleted on teardown, and
  entity counts were verified to return to baseline after every run.

## Traceability and evidence

| Artifact | Location |
| --- | --- |
| Automated suite | `automation/test_events_confirmed_findings.py` |
| Run record | `.test-commander/runs/RUN-20260613-020000/` |
| Quality report | `.test-commander/quality-report/current-quality-report.md` |
| Exploration notes | `.test-commander/exploration-notes/SESS-20260613-079/090/100.md` |
| Screenshots / response bodies | `.test-commander/evidence/` |
| Requirements | `.test-commander/documents/uploaded/events-requirements.md` |

## Suggested order of work

1. Defect 2 then Defect 1 -- close the credential exposure, then add authentication.
2. Defects 3 and 4 -- uniqueness and referential integrity at the generator/model layer.
3. Defect 5 -- enforce the declared operation set (likely the same generator change).
4. Re-run the suite; target 16 passed and a quality-gate PASS.
