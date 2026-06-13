# Requirements Review

## Executive summary

- Requirements parsed: **33**
- Findings: **79** across **7** dimensions
- Open questions: **0**

Findings per dimension:

- `atomicity`: 6
- `completeness`: 3
- `data-rules`: 2
- `edge-cases`: 33
- `negative-cases`: 33
- `risk`: 1
- `roles-permissions`: 1

## Findings

| Requirement | Dimension | Trigger |
| --- | --- | --- |
| REQ-001 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-001 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-002 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-002 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-003 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-003 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-004 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-004 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-005 | `completeness` | body too short (10 tokens; threshold <= 10) |
| REQ-005 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-005 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-006 | `completeness` | body too short (10 tokens; threshold <= 10) |
| REQ-006 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-006 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-007 | `atomicity` | comma-list joining 3+ items with and/or |
| REQ-007 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-007 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-007 | `roles-permissions` | permission verb(s) without role qualifier: delete |
| REQ-008 | `atomicity` | comma-list joining 3+ items with and/or |
| REQ-008 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-008 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-009 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-009 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-010 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-010 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-011 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-011 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-012 | `atomicity` | comma-list joining 3+ items with and/or |
| REQ-012 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-012 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-013 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-013 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-013 | `risk` | risk/compliance keyword(s): plaintext |
| REQ-014 | `atomicity` | multiple `and`-joined clauses |
| REQ-014 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-014 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-015 | `completeness` | body too short (9 tokens; threshold <= 10) |
| REQ-015 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-015 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-016 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-016 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-017 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-017 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-018 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-018 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-019 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-019 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-020 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-020 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-021 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-021 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-022 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-022 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-023 | `atomicity` | comma-list joining 3+ items with and/or |
| REQ-023 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-023 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-024 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-024 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-025 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-025 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-026 | `data-rules` | sensitive-data keyword(s) without constraint: token |
| REQ-026 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-026 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-027 | `data-rules` | sensitive-data keyword(s) without constraint: token |
| REQ-027 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-027 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-028 | `atomicity` | comma-list joining 3+ items with and/or |
| REQ-028 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-028 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-029 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-029 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-030 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-030 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-031 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-031 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-032 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-032 | `negative-cases` | no failure keyword (invalid/error/fail/...) |
| REQ-033 | `edge-cases` | no edge keyword (except/unless/otherwise/edge) |
| REQ-033 | `negative-cases` | no failure keyword (invalid/error/fail/...) |

## Per-requirement detail

### REQ-001

_Source: `events-requirements.md`_

> The system shall help a user find events of interest by matching event tags to the user's profile tags.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-002

_Source: `events-requirements.md`_

> The system shall hide events that do not match a user's profile interests.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-003

_Source: `events-requirements.md`_

> The system shall apply an AI recommender component to perform tag matching between profiles and events.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-004

_Source: `events-requirements.md`_

> The system shall expose all data through a REST API using a client/server model.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-005

_Source: `events-requirements.md`_

> The system shall store all data in a MongoDB database.

**Findings:**

- `completeness` — body too short (10 tokens; threshold <= 10)
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-006

_Source: `events-requirements.md`_

> The REST API shall serve both web and mobile clients.

**Findings:**

- `completeness` — body too short (10 tokens; threshold <= 10)
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-007

_Source: `events-requirements.md`_

> The server shall auto-generate REST create, read, update, and delete operations for every entity from the schema.

**Findings:**

- `atomicity` — comma-list joining 3+ items with and/or
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)
- `roles-permissions` — permission verb(s) without role qualifier: delete

### REQ-008

_Source: `events-requirements.md`_

> Every entity shall inherit a base class providing an id field, a dateCreated field, and a dateUpdated field whose persistence is auto-generated.

**Findings:**

- `atomicity` — comma-list joining 3+ items with and/or
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-009

_Source: `events-requirements.md`_

> The server shall enforce the single-field uniqueness constraints declared in the schema.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-010

_Source: `events-requirements.md`_

> A primary user shall be able to create other users that belong to the primary user's account.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-011

_Source: `events-requirements.md`_

> A user record shall include a username or email and a hashed password used for login.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-012

_Source: `events-requirements.md`_

> A user record shall capture the demographic fields age, location, and sex.

**Findings:**

- `atomicity` — comma-list joining 3+ items with and/or
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-013

_Source: `events-requirements.md`_

> The system shall store passwords only as hashed values and shall never return a plaintext password in any response.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)
- `risk` — risk/compliance keyword(s): plaintext

### REQ-014

_Source: `events-requirements.md`_

> Profile sharing and editing across an account is currently undefined and shall be specified before account-level profile sharing is implemented.

**Findings:**

- `atomicity` — multiple `and`-joined clauses
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-015

_Source: `events-requirements.md`_

> A user shall be able to own multiple profiles.

**Findings:**

- `completeness` — body too short (9 tokens; threshold <= 10)
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-016

_Source: `events-requirements.md`_

> Each profile shall define a set of interest tags that determine which events are relevant to that profile.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-017

_Source: `events-requirements.md`_

> The system shall provide built-in profiles that are read-only to users within an account.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-018

_Source: `events-requirements.md`_

> Each event shall carry a set of tags used for matching against profile tags.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-019

_Source: `events-requirements.md`_

> The system shall maintain a set of URLs to crawl for events.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-020

_Source: `events-requirements.md`_

> The crawl frequency is currently undefined and shall be specified before crawl scheduling is implemented.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-021

_Source: `events-requirements.md`_

> The system shall support HTTP-based crawls and shall store per-site instructions describing how to extract events.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-022

_Source: `events-requirements.md`_

> The system shall support REST-API-based crawls in addition to HTTP-based crawls.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-023

_Source: `events-requirements.md`_

> The crawl workflow shall, for a configured event website, find URLs to crawl, extract events from those URLs, and tag the extracted events.

**Findings:**

- `atomicity` — comma-list joining 3+ items with and/or
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-024

_Source: `events-requirements.md`_

> The REST API shall return only the events that belong to the authenticated user.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-025

_Source: `events-requirements.md`_

> The REST API shall allow an authenticated user to submit feedback on an event.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-026

_Source: `events-requirements.md`_

> User authentication shall use either JSON Web Tokens or session tokens.

**Findings:**

- `data-rules` — sensitive-data keyword(s) without constraint: token
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-027

_Source: `events-requirements.md`_

> The API shall verify the caller's token on every request after login and shall scope returned data to that user.

**Findings:**

- `data-rules` — sensitive-data keyword(s) without constraint: token
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-028

_Source: `events-requirements.md`_

> The auto-generated server shall produce the authentication, oAuth authorization, and crawl-prevention logic for every entity.

**Findings:**

- `atomicity` — comma-list joining 3+ items with and/or
- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-029

_Source: `events-requirements.md`_

> The API shall apply a rate limit to API requests and to scraping requests.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-030

_Source: `events-requirements.md`_

> The system shall record per-user usage counts, including scrape counts and external AI API call counts, in a usage store.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-031

_Source: `events-requirements.md`_

> The create-user workflow shall create an account first and then create a user attached to that account.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-032

_Source: `events-requirements.md`_

> The system shall provide a system-level workflow to create a profile.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

### REQ-033

_Source: `events-requirements.md`_

> The event-search workflow shall return the events that match a selected profile.

**Findings:**

- `edge-cases` — no edge keyword (except/unless/otherwise/edge)
- `negative-cases` — no failure keyword (invalid/error/fail/...)

## Traceability

Parsed requirement IDs (document order):

REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006, REQ-007, REQ-008, REQ-009, REQ-010, REQ-011, REQ-012, REQ-013, REQ-014, REQ-015, REQ-016, REQ-017, REQ-018, REQ-019, REQ-020, REQ-021, REQ-022, REQ-023, REQ-024, REQ-025, REQ-026, REQ-027, REQ-028, REQ-029, REQ-030, REQ-031, REQ-032, REQ-033
