# BDD summary - the-system-shall-support-http-based-crawls-and-shall-store-per-site-instructions-describing

_Source: `test-ideas/REQ-021.md`_

- Feature: The system shall support HTTP-based crawls and shall store per-site instructions describing...
- Requirement: REQ-021
- Scenarios: 20
- Candidates realized: CS-079-001, CS-079-002, CS-079-003, CS-079-004, CS-079-005, CS-079-006, CS-079-007, CS-090-001, CS-090-002, CS-090-003, CS-090-004, CS-090-005, CS-090-006, CS-100-001, CS-100-002, CS-100-003, CS-100-004, CS-100-005, CS-100-006, CS-100-007
- Sessions: SESS-20260613-079, SESS-20260613-090, SESS-20260613-100
- Review verdict: pass

## Scenarios

| scenario | req | cs | type | linked_anomaly |
| --- | --- | --- | --- | --- |
| Reproduce auth-mismatch on http://localhost:4200/ | REQ-021 | CS-079-001 | negative | auth-mismatch |
| Reproduce auth-mismatch on http://localhost:5500/api/user | REQ-021 | CS-079-002 | negative | auth-mismatch |
| Reproduce unexpected-state on http://localhost:5500/api/user | REQ-021 | CS-079-003 | negative | unexpected-state |
| Follow-up exploration to fully cover acceptance criterion #1: 'Every flow under 'Authentication, authorization, and credential handling' comple' | REQ-021 | CS-079-004 | edge | - |
| Follow-up exploration to fully cover acceptance criterion #3: 'At least one anomaly per universal category is documented or explained away.' | REQ-021 | CS-079-005 | edge | - |
| Happy path: GET /api/user returns 200 | REQ-021 | CS-079-006 | happy | - |
| Happy path: GET /api/metadata returns 200 | REQ-021 | CS-079-007 | happy | - |
| Reproduce unexpected-state on http://localhost:5500/api/user | REQ-021 | CS-090-001 | negative | unexpected-state |
| Reproduce unexpected-state on http://localhost:5500/api/user | REQ-021 | CS-090-002 | negative | unexpected-state |
| Follow-up exploration to fully cover acceptance criterion #1: 'Every flow under 'User entity CRUD and field validation' completes the happy pat' | REQ-021 | CS-090-003 | edge | - |
| Follow-up exploration to fully cover acceptance criterion #3: 'At least one anomaly per universal category is documented or explained away.' | REQ-021 | CS-090-004 | edge | - |
| Happy path: POST /api/user returns 200 | REQ-021 | CS-090-005 | happy | - |
| Happy path: DELETE /api/user returns 200 | REQ-021 | CS-090-006 | happy | - |
| Reproduce unexpected-state on http://localhost:5500/api/profile | REQ-021 | CS-100-001 | negative | unexpected-state |
| Reproduce unexpected-state on http://localhost:5500/api/crawl | REQ-021 | CS-100-002 | negative | unexpected-state |
| Follow-up exploration to fully cover acceptance criterion #1: 'Every flow under 'Untested entity CRUD and relationship integrity' completes the' | REQ-021 | CS-100-003 | edge | - |
| Follow-up exploration to fully cover acceptance criterion #3: 'At least one anomaly per universal category is documented or explained away.' | REQ-021 | CS-100-004 | edge | - |
| Happy path: POST /api/profile returns 200 | REQ-021 | CS-100-005 | happy | - |
| Happy path: POST /api/crawl returns 200 | REQ-021 | CS-100-006 | happy | - |
| Happy path: DELETE /api/profile returns 200 | REQ-021 | CS-100-007 | happy | - |
