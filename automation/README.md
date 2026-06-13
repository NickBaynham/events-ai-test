# Events API findings — automated suite

Executable translation of `.test-commander/bdd/features/events-confirmed-findings.feature`.
API-level PyTest against the live events backend (stdlib `urllib` only; no extra deps).

## Run

```sh
# 1. Start the backend (mongo + API + UI):
( cd ~/projects/events && make run )

# 2. Run the suite (any interpreter with pytest):
EVENTS_BASE_URL=http://127.0.0.1:5500 python -m pytest automation -v
```

If the API is unreachable the suite skips rather than failing.

## What it asserts

Last run: **10 passed, 6 xfailed** (0.14s). The suite is green; the 6 xfails are the
confirmed defects, tracked so a fix surfaces as XPASS.

| Test | REQ | Status | Meaning |
| --- | --- | --- | --- |
| `test_user_field_constraints_rejected` (6 cases) | REQ-009 | PASS | netWorth/gender/username/email/password validation enforced |
| `test_related_entity_range_constraints_rejected` (4 cases) | REQ-018 | PASS | affinity/rating/cost ranges enforced |
| `test_duplicate_username_rejected` | REQ-009 | XFAIL | uniqueness not enforced (CH-002) |
| `test_profile_with_missing_user_rejected` | REQ-016 | XFAIL | dangling FK accepted (CH-003) |
| `test_userevent_with_missing_refs_rejected` | REQ-016 | XFAIL | dangling FKs accepted (CH-003) |
| `test_create_refused_for_read_delete_entity` | REQ-007 | XFAIL | create on `rd` Crawl allowed (CH-003) |
| `test_user_response_excludes_password` | REQ-013 | XFAIL | password field present in responses (CH-001) |
| `test_reads_require_authentication` | REQ-027 | XFAIL | reads unauthenticated (CH-001) |

## Test-data safety

Tests that may create records use the `cleanup` fixture to delete them on teardown;
entity counts are verified to return to baseline. Validation tests send invalid-only
payloads (rejected, no writes). Reference ids (account/user/event/profile/url) are read
live, never hardcoded.

## Not included

The two UI scenarios from the feature (dashboard-requires-login, etc.) are browser-level
and belong in a Playwright UI spec; this suite is API-only. The auto-generated
Playwright/TypeScript scaffolds under `.test-commander/bdd/` remain as a traceability
skeleton but are not runnable as-is.
