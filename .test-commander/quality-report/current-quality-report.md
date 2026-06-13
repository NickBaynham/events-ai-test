# Current Quality Report

- Generated: 2026-06-13T03:00:00+00:00 (injected clock)

## How to read this report

- **[fact]** - measured directly from a workspace artifact.
- **[interpretation]** - synthesis a human or Claude adds; not a measured value.
- **[review]** - an item that needs human review before release.

## Executive summary [interpretation]

_[fact]_ 33 requirement(s); latest run RUN-20260613-020000 (passed: 10, failed: 6, flaky: 0); 0 open question(s).

_[interpretation] Claude summarizes overall quality posture from the facts below._

## Coverage [fact]

Requirements inventoried: 33. See `traceability/requirements-map.md`.

## Requirements readiness [review]

33 requirement(s) inventoried.
_[review] confirm each requirement is testable and has acceptance criteria._

## Exploratory findings [fact]

4 exploration session summary(ies) recorded.

## Automated regression status [fact]

Latest run: RUN-20260613-020000 - passed: 10, failed: 6, flaky: 0.

| requirement | candidate | scenario |
| --- | --- | --- |
| REQ-007 | CS-900-014 | test_create_refused_for_read_delete_entity | (failed)
| REQ-009 | CS-900-001 | test_user_field_constraints_rejected[netWorth-20000000-less than or equal to 10000000] | (passed)
| REQ-009 | CS-900-002 | test_user_field_constraints_rejected[netWorth--5-greater than or equal to 0] | (passed)
| REQ-009 | CS-900-003 | test_user_field_constraints_rejected[gender-purple-'male', 'female' or 'other'] | (passed)
| REQ-009 | CS-900-004 | test_user_field_constraints_rejected[username-ab-at least 3 characters] | (passed)
| REQ-009 | CS-900-005 | test_user_field_constraints_rejected[email-notanemail-match pattern] | (passed)
| REQ-009 | CS-900-006 | test_user_field_constraints_rejected[password-short-at least 8 characters] | (passed)
| REQ-009 | CS-900-011 | test_duplicate_username_rejected | (failed)
| REQ-013 | CS-900-015 | test_user_response_excludes_password | (failed)
| REQ-016 | CS-900-012 | test_profile_with_missing_user_rejected | (failed)
| REQ-016 | CS-900-013 | test_userevent_with_missing_refs_rejected | (failed)
| REQ-018 | CS-900-007 | test_related_entity_range_constraints_rejected[tagaffinity-<lambda>-affinity>100] | (passed)
| REQ-018 | CS-900-008 | test_related_entity_range_constraints_rejected[tagaffinity-<lambda>-affinity<-100] | (passed)
| REQ-018 | CS-900-009 | test_related_entity_range_constraints_rejected[userevent-<lambda>-rating>5] | (passed)
| REQ-018 | CS-900-010 | test_related_entity_range_constraints_rejected[event-<lambda>-cost<0] | (passed)
| REQ-027 | CS-900-016 | test_reads_require_authentication | (failed)

## Known risks [fact]

_None recorded._

## Known defects [fact]

| requirement | candidate | scenario |
| --- | --- | --- |
| REQ-007 | CS-900-014 | test_create_refused_for_read_delete_entity |
| REQ-009 | CS-900-011 | test_duplicate_username_rejected |
| REQ-013 | CS-900-015 | test_user_response_excludes_password |
| REQ-016 | CS-900-012 | test_profile_with_missing_user_rejected |
| REQ-016 | CS-900-013 | test_userevent_with_missing_refs_rejected |
| REQ-027 | CS-900-016 | test_reads_require_authentication |

## Open questions [review]

0 open question(s) in `requirements/open-questions.md`.
_[review] resolve the open questions that block release._

## Automation health [fact]

See `automation-plan/review-summary.md`.

## Flaky tests [fact]

_No flaky tests in the latest run._

## Evidence summary [fact]

_No evidence recorded._

## Traceability summary [fact]

See `traceability/test-map.md` for the requirement -> result chain.

## Recommendations [interpretation]

_[interpretation] Claude proposes next actions from the facts above._

## Release readiness [review]

_[interpretation] run `/tc:quality-gate` for a PASS/WARN/FAIL verdict against project thresholds._
_[review] a human signs off on release readiness._

## Recent changes [fact]

Recent runs:
- RUN-20260613-020000
