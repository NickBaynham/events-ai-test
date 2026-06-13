# Project Metadata

Project identity, initialization timestamp, Test Commander version, and any
project-level overrides.

## Identity

| Field | Value |
| --- | --- |
| Project name | Events |
| One-line description | Events API is the backend for the Events UI; full stack is an Angular frontend over a REST API backed by MongoDB. |
| Application under test | Full stack — Frontend `http://localhost:4200`, Backend `http://127.0.0.1:5500` (Swagger UI `/docs`, OpenAPI `/openapi.json`). UI reaches the API via a `/api` proxy on port 4200. |
| Tech stack / type | Angular frontend; REST API backend (`/docs` Swagger UI suggests FastAPI — confirm); MongoDB in a local Docker container. |
| Owner / team | TBD |
| Primary testing goals | TBD |

## Initialization

| Field | Value |
| --- | --- |
| Initialized | 2026-06-12 |
| Test Commander version | 0.0.0 |
| Workspace path | `.test-commander/` |

## Project-level overrides

None yet. Record any deviations from Test Commander defaults here, and mirror
configurable settings into `config.yaml`.
