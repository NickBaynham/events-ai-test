# Test run RUN-20260613-020000

- Mode: all
- Generated: 2026-06-13T02:00:00+00:00 (injected clock)
- Results: 16 (passed: 10, failed: 6, flaky: 0)

> Evidence routed to `evidence/` and indexed in `evidence/evidence-index.md` by the `tc-evidence` indexer.

| requirement | candidate | scenario | spec | result | retries |
| --- | --- | --- | --- | --- | --- |
| REQ-007 | CS-900-014 | test_create_refused_for_read_delete_entity | automation/test_events_confirmed_findings.py | failed | 0 |
| REQ-009 | CS-900-001 | test_user_field_constraints_rejected[netWorth-20000000-less than or equal to 10000000] | automation/test_events_confirmed_findings.py | passed | 0 |
| REQ-009 | CS-900-002 | test_user_field_constraints_rejected[netWorth--5-greater than or equal to 0] | automation/test_events_confirmed_findings.py | passed | 0 |
| REQ-009 | CS-900-003 | test_user_field_constraints_rejected[gender-purple-'male', 'female' or 'other'] | automation/test_events_confirmed_findings.py | passed | 0 |
| REQ-009 | CS-900-004 | test_user_field_constraints_rejected[username-ab-at least 3 characters] | automation/test_events_confirmed_findings.py | passed | 0 |
| REQ-009 | CS-900-005 | test_user_field_constraints_rejected[email-notanemail-match pattern] | automation/test_events_confirmed_findings.py | passed | 0 |
| REQ-009 | CS-900-006 | test_user_field_constraints_rejected[password-short-at least 8 characters] | automation/test_events_confirmed_findings.py | passed | 0 |
| REQ-009 | CS-900-011 | test_duplicate_username_rejected | automation/test_events_confirmed_findings.py | failed | 0 |
| REQ-013 | CS-900-015 | test_user_response_excludes_password | automation/test_events_confirmed_findings.py | failed | 0 |
| REQ-016 | CS-900-012 | test_profile_with_missing_user_rejected | automation/test_events_confirmed_findings.py | failed | 0 |
| REQ-016 | CS-900-013 | test_userevent_with_missing_refs_rejected | automation/test_events_confirmed_findings.py | failed | 0 |
| REQ-018 | CS-900-007 | test_related_entity_range_constraints_rejected[tagaffinity-<lambda>-affinity>100] | automation/test_events_confirmed_findings.py | passed | 0 |
| REQ-018 | CS-900-008 | test_related_entity_range_constraints_rejected[tagaffinity-<lambda>-affinity<-100] | automation/test_events_confirmed_findings.py | passed | 0 |
| REQ-018 | CS-900-009 | test_related_entity_range_constraints_rejected[userevent-<lambda>-rating>5] | automation/test_events_confirmed_findings.py | passed | 0 |
| REQ-018 | CS-900-010 | test_related_entity_range_constraints_rejected[event-<lambda>-cost<0] | automation/test_events_confirmed_findings.py | passed | 0 |
| REQ-027 | CS-900-016 | test_reads_require_authentication | automation/test_events_confirmed_findings.py | failed | 0 |
