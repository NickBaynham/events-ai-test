# EventMan — Requirements

Structured requirements extracted from `events.docx`. The raw conversion with full
section context and source line numbers is preserved at
`documents/uploaded/requirements/events-requirements.md` for traceability. Each
`REQ-NNN` below is a single testable statement. TBD and hedged wording is preserved
from the source so requirements review flags it as a testability gap.

## Purpose and recommendation

REQ-001: The system shall help a user find events of interest by matching event tags to the user's profile tags.

REQ-002: The system shall hide events that do not match a user's profile interests.

REQ-003: The system shall apply an AI recommender component to perform tag matching between profiles and events.

## Architecture and platform

REQ-004: The system shall expose all data through a REST API using a client/server model.

REQ-005: The system shall store all data in a MongoDB database.

REQ-006: The REST API shall serve both web and mobile clients.

REQ-007: The server shall auto-generate REST create, read, update, and delete operations for every entity from the schema.

REQ-008: Every entity shall inherit a base class providing an id field, a dateCreated field, and a dateUpdated field whose persistence is auto-generated.

REQ-009: The server shall enforce the single-field uniqueness constraints declared in the schema.

## Accounts and users

REQ-010: A primary user shall be able to create other users that belong to the primary user's account.

REQ-011: A user record shall include a username or email and a hashed password used for login.

REQ-012: A user record shall capture the demographic fields age, location, and sex.

REQ-013: The system shall store passwords only as hashed values and shall never return a plaintext password in any response.

REQ-014: Profile sharing and editing across an account is currently undefined and shall be specified before account-level profile sharing is implemented.

## Profiles and tags

REQ-015: A user shall be able to own multiple profiles.

REQ-016: Each profile shall define a set of interest tags that determine which events are relevant to that profile.

REQ-017: The system shall provide built-in profiles that are read-only to users within an account.

REQ-018: Each event shall carry a set of tags used for matching against profile tags.

## Crawling and event extraction

REQ-019: The system shall maintain a set of URLs to crawl for events.

REQ-020: The crawl frequency is currently undefined and shall be specified before crawl scheduling is implemented.

REQ-021: The system shall support HTTP-based crawls and shall store per-site instructions describing how to extract events.

REQ-022: The system shall support REST-API-based crawls in addition to HTTP-based crawls.

REQ-023: The crawl workflow shall, for a configured event website, find URLs to crawl, extract events from those URLs, and tag the extracted events.

## REST API and multi-user security

REQ-024: The REST API shall return only the events that belong to the authenticated user.

REQ-025: The REST API shall allow an authenticated user to submit feedback on an event.

REQ-026: User authentication shall use either JSON Web Tokens or session tokens.

REQ-027: The API shall verify the caller's token on every request after login and shall scope returned data to that user.

REQ-028: The auto-generated server shall produce the authentication, oAuth authorization, and crawl-prevention logic for every entity.

REQ-029: The API shall apply a rate limit to API requests and to scraping requests.

REQ-030: The system shall record per-user usage counts, including scrape counts and external AI API call counts, in a usage store.

## Workflows

REQ-031: The create-user workflow shall create an account first and then create a user attached to that account.

REQ-032: The system shall provide a system-level workflow to create a profile.

REQ-033: The event-search workflow shall return the events that match a selected profile.
