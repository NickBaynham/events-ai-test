# BDD summary - the-crawl-frequency-is-currently-undefined-and-shall-be-specified-before-crawl

_Source: `test-ideas/REQ-020.md`_

- Feature: The crawl frequency is currently undefined and shall be specified before crawl...
- Requirement: REQ-020
- Scenarios: 7
- Candidates realized: CS-100-001, CS-100-002, CS-100-003, CS-100-004, CS-100-005, CS-100-006, CS-100-007
- Sessions: SESS-20260613-100
- Review verdict: pass

## Scenarios

| scenario | req | cs | type | linked_anomaly |
| --- | --- | --- | --- | --- |
| Reproduce unexpected-state on http://localhost:5500/api/profile | REQ-020 | CS-100-001 | negative | unexpected-state |
| Reproduce unexpected-state on http://localhost:5500/api/crawl | REQ-020 | CS-100-002 | negative | unexpected-state |
| Follow-up exploration to fully cover acceptance criterion #1: 'Every flow under 'Untested entity CRUD and relationship integrity' completes the' | REQ-020 | CS-100-003 | edge | - |
| Follow-up exploration to fully cover acceptance criterion #3: 'At least one anomaly per universal category is documented or explained away.' | REQ-020 | CS-100-004 | edge | - |
| Happy path: POST /api/profile returns 200 | REQ-020 | CS-100-005 | happy | - |
| Happy path: POST /api/crawl returns 200 | REQ-020 | CS-100-006 | happy | - |
| Happy path: DELETE /api/profile returns 200 | REQ-020 | CS-100-007 | happy | - |
