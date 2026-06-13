# Requirements Inventory

Total: **33** (in document order).

| ID | Source | Body |
| --- | --- | --- |
| REQ-001 | `events-requirements.md` | The system shall help a user find events of interest by matching event tags to the user's profile tags. |
| REQ-002 | `events-requirements.md` | The system shall hide events that do not match a user's profile interests. |
| REQ-003 | `events-requirements.md` | The system shall apply an AI recommender component to perform tag matching between profiles and events. |
| REQ-004 | `events-requirements.md` | The system shall expose all data through a REST API using a client/server model. |
| REQ-005 | `events-requirements.md` | The system shall store all data in a MongoDB database. |
| REQ-006 | `events-requirements.md` | The REST API shall serve both web and mobile clients. |
| REQ-007 | `events-requirements.md` | The server shall auto-generate REST create, read, update, and delete operations for every entity from the schema. |
| REQ-008 | `events-requirements.md` | Every entity shall inherit a base class providing an id field, a dateCreated field, and a dateUpdated field whose per... |
| REQ-009 | `events-requirements.md` | The server shall enforce the single-field uniqueness constraints declared in the schema. |
| REQ-010 | `events-requirements.md` | A primary user shall be able to create other users that belong to the primary user's account. |
| REQ-011 | `events-requirements.md` | A user record shall include a username or email and a hashed password used for login. |
| REQ-012 | `events-requirements.md` | A user record shall capture the demographic fields age, location, and sex. |
| REQ-013 | `events-requirements.md` | The system shall store passwords only as hashed values and shall never return a plaintext password in any response. |
| REQ-014 | `events-requirements.md` | Profile sharing and editing across an account is currently undefined and shall be specified before account-level prof... |
| REQ-015 | `events-requirements.md` | A user shall be able to own multiple profiles. |
| REQ-016 | `events-requirements.md` | Each profile shall define a set of interest tags that determine which events are relevant to that profile. |
| REQ-017 | `events-requirements.md` | The system shall provide built-in profiles that are read-only to users within an account. |
| REQ-018 | `events-requirements.md` | Each event shall carry a set of tags used for matching against profile tags. |
| REQ-019 | `events-requirements.md` | The system shall maintain a set of URLs to crawl for events. |
| REQ-020 | `events-requirements.md` | The crawl frequency is currently undefined and shall be specified before crawl scheduling is implemented. |
| REQ-021 | `events-requirements.md` | The system shall support HTTP-based crawls and shall store per-site instructions describing how to extract events. |
| REQ-022 | `events-requirements.md` | The system shall support REST-API-based crawls in addition to HTTP-based crawls. |
| REQ-023 | `events-requirements.md` | The crawl workflow shall, for a configured event website, find URLs to crawl, extract events from those URLs, and tag... |
| REQ-024 | `events-requirements.md` | The REST API shall return only the events that belong to the authenticated user. |
| REQ-025 | `events-requirements.md` | The REST API shall allow an authenticated user to submit feedback on an event. |
| REQ-026 | `events-requirements.md` | User authentication shall use either JSON Web Tokens or session tokens. |
| REQ-027 | `events-requirements.md` | The API shall verify the caller's token on every request after login and shall scope returned data to that user. |
| REQ-028 | `events-requirements.md` | The auto-generated server shall produce the authentication, oAuth authorization, and crawl-prevention logic for every... |
| REQ-029 | `events-requirements.md` | The API shall apply a rate limit to API requests and to scraping requests. |
| REQ-030 | `events-requirements.md` | The system shall record per-user usage counts, including scrape counts and external AI API call counts, in a usage st... |
| REQ-031 | `events-requirements.md` | The create-user workflow shall create an account first and then create a user attached to that account. |
| REQ-032 | `events-requirements.md` | The system shall provide a system-level workflow to create a profile. |
| REQ-033 | `events-requirements.md` | The event-search workflow shall return the events that match a selected profile. |
