# Hand-authored from confirmed live findings (CH-001/002/003, SESS-20260613-079/090/100).
# These specify the INTENDED behavior. Scenarios tagged @defect currently FAIL against
# the running events API (they document confirmed bugs); @passing currently hold.
# Concrete steps are written for an API-level runner against http://localhost:5500.
# Complements the auto-generated per-REQ scaffolds, which need step refinement.

Feature: Events API data integrity, capability scope, and credential handling
  As a quality engineer
  I want the events API to enforce the constraints declared in /api/metadata
  So that stored data stays consistent and credentials are protected

  Background:
    Given the events API is reachable at "http://localhost:5500"
    And an existing account id and user id are known

  # --- Field validation: confirmed WORKING (regression guards) ---

  @passing @req:REQ-009 @area:validation @smoke
  Scenario Outline: Field constraints are enforced on user create
    When a user is POSTed with <field> set to "<bad_value>"
    Then the response status is 422
    And the error message identifies "<field>" as invalid

    Examples:
      | field    | bad_value  |
      | netWorth | 20000000   |
      | netWorth | -5         |
      | gender   | purple     |
      | username | ab         |
      | email    | notanemail |
      | password | short      |

  @passing @req:REQ-018 @area:validation
  Scenario Outline: Range constraints are enforced on related entities
    When a "<entity>" is POSTed with "<field>" set to <bad_value>
    Then the response status is 422

    Examples:
      | entity      | field    | bad_value |
      | tagaffinity | affinity | 500       |
      | tagaffinity | affinity | -500      |
      | userevent   | rating   | 9         |
      | event       | cost     | -5        |

  # --- Uniqueness: confirmed DEFECT (CH-002) ---

  @defect @req:REQ-009 @area:data-integrity @regression
  Scenario: Duplicate username is rejected
    Given a user already exists with username "tc_dupe_user"
    When a second user is POSTed with username "tc_dupe_user" and an otherwise valid body
    Then the response status is 409
    And no second user with username "tc_dupe_user" exists
    # ACTUAL: returns 200 and creates a duplicate; uniqueness not enforced.

  # --- Referential integrity: confirmed DEFECT (CH-003) ---

  @defect @req:REQ-016 @area:data-integrity @regression
  Scenario: A profile referencing a non-existent user is rejected
    When a profile is POSTed with userId "000000000000000000000000"
    Then the response status is 422
    And no orphan profile is created
    # ACTUAL: returns 200 and creates an orphan; referential integrity not enforced.

  @defect @req:REQ-016 @area:data-integrity @regression
  Scenario: A user-event referencing non-existent user and event is rejected
    When a userevent is POSTed with userId "000000000000000000000000" and eventId "000000000000000000000000"
    Then the response status is 422
    # ACTUAL: returns 200 and creates an orphan.

  # --- Operation scope: confirmed DEFECT (CH-002/003) ---

  @defect @req:REQ-007 @area:capability-scope @regression
  Scenario: Delete is refused for an entity declared without delete (User is "rcu")
    Given a user exists with id "<user_id>"
    When that user is deleted via DELETE /api/user/<user_id>
    Then the response status is 405
    # ACTUAL: returns 200 and deletes; declared operation set not enforced.

  @defect @req:REQ-007 @area:capability-scope @regression
  Scenario: Create is refused for an entity declared without create (Crawl is "rd")
    When a crawl is POSTed with a valid urlId
    Then the response status is 405
    # ACTUAL: returns 200 and creates; declared operation set not enforced.

  # --- Credential handling: confirmed DEFECTS (CH-001) ---

  @defect @req:REQ-013 @area:security @regression
  Scenario: User responses never expose the password field
    When the user list is fetched via GET /api/user
    Then no user record in the response contains a "password" field
    # ACTUAL: every record includes a password field (masked to ~50k zero chars).

  @defect @req:REQ-027 @area:security @regression
  Scenario: Reads require authentication
    When GET /api/user is sent with no Authorization header
    Then the response status is 401
    # ACTUAL: returns 200; no authentication is enforced at any layer.

  @defect @req:REQ-027 @area:security @ui
  Scenario: The admin dashboard requires authentication
    When the frontend at "http://localhost:4200/" is opened without a session
    Then the user is redirected to a login screen
    # ACTUAL: the full admin dashboard renders with no login gate.
