# BDD summary - the-system-shall-expose-all-data-through-a-rest-api-using-a

_Source: `test-ideas/REQ-004.md`_

- Feature: The system shall expose all data through a REST API using a...
- Requirement: REQ-004
- Scenarios: 7
- Candidates realized: CS-079-001, CS-079-002, CS-079-003, CS-079-004, CS-079-005, CS-079-006, CS-079-007
- Sessions: SESS-20260613-079
- Review verdict: pass

## Scenarios

| scenario | req | cs | type | linked_anomaly |
| --- | --- | --- | --- | --- |
| Reproduce auth-mismatch on http://localhost:4200/ | REQ-004 | CS-079-001 | negative | auth-mismatch |
| Reproduce auth-mismatch on http://localhost:5500/api/user | REQ-004 | CS-079-002 | negative | auth-mismatch |
| Reproduce unexpected-state on http://localhost:5500/api/user | REQ-004 | CS-079-003 | negative | unexpected-state |
| Follow-up exploration to fully cover acceptance criterion #1: 'Every flow under 'Authentication, authorization, and credential handling' comple' | REQ-004 | CS-079-004 | edge | - |
| Follow-up exploration to fully cover acceptance criterion #3: 'At least one anomaly per universal category is documented or explained away.' | REQ-004 | CS-079-005 | edge | - |
| Happy path: GET /api/user returns 200 | REQ-004 | CS-079-006 | happy | - |
| Happy path: GET /api/metadata returns 200 | REQ-004 | CS-079-007 | happy | - |
