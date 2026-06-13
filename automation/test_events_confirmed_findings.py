"""Executable translation of bdd/features/events-confirmed-findings.feature.

Scenarios specify the INTENDED behavior. The @passing field-validation guards
hold today. The @defect specs document confirmed bugs (CH-001/002/003): they are
marked xfail(strict=False) so the suite stays green while clearly listing each
bug as XFAIL. If the product is fixed, the xfail flips to XPASS and flags it.

Traceability: each test carries the originating REQ-ID and BDD scenario in its
docstring. Tests that may create data use the `cleanup` fixture to delete it.
"""
import uuid

import pytest


def _valid_user(refs, **overrides):
    body = {
        "username": "tc_" + uuid.uuid4().hex[:12],
        "email": "tc_" + uuid.uuid4().hex[:8] + "@example.com",
        "password": "validpass123",
        "firstName": "Test",
        "lastName": "User",
        "isAccountOwner": False,
        "accountId": refs["account"],
        "netWorth": 1000,
        "gender": "male",
    }
    body.update(overrides)
    return body


# --- @passing: field validation is enforced (REQ-009/REQ-018 regression guards) ---

@pytest.mark.parametrize("field,bad_value,fragment", [
    ("netWorth", 20000000, "less than or equal to 10000000"),
    ("netWorth", -5, "greater than or equal to 0"),
    ("gender", "purple", "'male', 'female' or 'other'"),
    ("username", "ab", "at least 3 characters"),
    ("email", "notanemail", "match pattern"),
    ("password", "short", "at least 8 characters"),
])
def test_user_field_constraints_rejected(api, refs, field, bad_value, fragment):
    """REQ-009 / field validation -- 'Field constraints are enforced on user create'."""
    status, payload = api.post("/api/user", _valid_user(refs, **{field: bad_value}))
    assert status == 422, f"{field}={bad_value!r} should be rejected, got {status}"
    msg = payload.get("message", "") if isinstance(payload, dict) else ""
    assert fragment in msg, f"expected {fragment!r} in error message, got {msg!r}"


@pytest.mark.parametrize("entity,body_fn,desc", [
    ("tagaffinity", lambda r: {"tag": "tc", "affinity": 500, "profileId": r["profile"]}, "affinity>100"),
    ("tagaffinity", lambda r: {"tag": "tc", "affinity": -500, "profileId": r["profile"]}, "affinity<-100"),
    ("userevent", lambda r: {"userId": r["user"], "eventId": r["event"], "rating": 9}, "rating>5"),
    ("event", lambda r: {"url": "http://e.com/x", "title": "T", "dateTime": "2026-07-01T10:00:00Z", "cost": -5}, "cost<0"),
])
def test_related_entity_range_constraints_rejected(api, refs, entity, body_fn, desc):
    """REQ-018 / field validation -- 'Range constraints are enforced on related entities'."""
    status, _ = api.post(f"/api/{entity}", body_fn(refs))
    assert status == 422, f"{entity} {desc} should be rejected, got {status}"


# --- @defect: uniqueness not enforced (REQ-009, CH-002) ---

@pytest.mark.xfail(strict=False, reason="CH-002: username uniqueness not enforced; duplicate create returns 200")
def test_duplicate_username_rejected(api, refs, cleanup):
    """REQ-009 -- 'Duplicate username is rejected'."""
    first = _valid_user(refs)
    s1, p1 = api.post("/api/user", first)
    assert s1 in (200, 201)
    cleanup.append(("user", api.id_of(api.first(p1)) if isinstance(p1, dict) else None))
    dupe = _valid_user(refs, username=first["username"])
    status, payload = api.post("/api/user", dupe)
    if status in (200, 201):
        cleanup.append(("user", api.id_of(api.first(payload)) if isinstance(payload, dict) else None))
    assert status == 409, f"duplicate username should be 409, got {status}"


# --- @defect: referential integrity not enforced (REQ-016, CH-003) ---

@pytest.mark.xfail(strict=False, reason="CH-003: dangling foreign keys accepted; orphan created with 200")
def test_profile_with_missing_user_rejected(api, cleanup):
    """REQ-016 -- 'A profile referencing a non-existent user is rejected'."""
    from conftest import FAKE_OBJECT_ID
    status, payload = api.post("/api/profile", {"name": "tc_orphan", "userId": FAKE_OBJECT_ID})
    if status in (200, 201):
        cleanup.append(("profile", api.id_of(api.first(payload)) if isinstance(payload, dict) else None))
    assert status == 422, f"dangling userId should be 422, got {status}"


@pytest.mark.xfail(strict=False, reason="CH-003: dangling foreign keys accepted; orphan created with 200")
def test_userevent_with_missing_refs_rejected(api, cleanup):
    """REQ-016 -- 'A user-event referencing non-existent user and event is rejected'."""
    from conftest import FAKE_OBJECT_ID
    status, payload = api.post("/api/userevent", {"userId": FAKE_OBJECT_ID, "eventId": FAKE_OBJECT_ID})
    if status in (200, 201):
        cleanup.append(("userevent", api.id_of(api.first(payload)) if isinstance(payload, dict) else None))
    assert status == 422, f"dangling refs should be 422, got {status}"


# --- @defect: declared operation scope not enforced (REQ-007, CH-002/003) ---

@pytest.mark.xfail(strict=False, reason="CH-003: Crawl declared 'rd' but create returns 200")
def test_create_refused_for_read_delete_entity(api, refs, cleanup):
    """REQ-007 -- 'Create is refused for an entity declared without create (Crawl is rd)'."""
    status, payload = api.post("/api/crawl", {"urlId": refs["url"]})
    if status in (200, 201):
        cleanup.append(("crawl", api.id_of(api.first(payload)) if isinstance(payload, dict) else None))
    assert status == 405, f"create on rd-only Crawl should be 405, got {status}"


# --- @defect: credential handling (REQ-013/REQ-027, CH-001) ---

@pytest.mark.xfail(strict=False, reason="CH-001: password field present in /api/user responses")
def test_user_response_excludes_password(api):
    """REQ-013 -- 'User responses never expose the password field'."""
    records = api.records(api.get("/api/user")[1])
    assert records, "expected at least one user"
    offenders = [r for r in records[:50] if isinstance(r, dict) and "password" in r]
    assert not offenders, f"{len(offenders)} user records expose a password field"


@pytest.mark.xfail(strict=False, reason="CH-001: reads are unauthenticated; no auth enforced")
def test_reads_require_authentication(api):
    """REQ-027 -- 'Reads require authentication'."""
    status, _ = api.get("/api/user")
    assert status == 401, f"unauthenticated read should be 401, got {status}"
