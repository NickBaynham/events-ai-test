"""Pytest fixtures for the events API findings suite.

Targets the live events backend (default http://127.0.0.1:5500). Uses stdlib
urllib only (no third-party HTTP dependency) so the suite runs anywhere.
Start the backend with `make run` in ~/projects/events before running.
"""
import json
import os
import urllib.error
import urllib.request

import pytest

BASE_URL = os.environ.get("EVENTS_BASE_URL", "http://127.0.0.1:5500")
FAKE_OBJECT_ID = "000000000000000000000000"


def _request(method, path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    headers = {"Content-Type": "application/json"} if data else {}
    req = urllib.request.Request(BASE_URL + path, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            raw = resp.read().decode()
            status = resp.status
    except urllib.error.HTTPError as exc:
        raw = exc.read().decode("utf-8", "replace")
        status = exc.code
    try:
        payload = json.loads(raw)
    except json.JSONDecodeError:
        payload = raw
    return status, payload


class Api:
    """Thin HTTP client returning (status, json) tuples."""

    def get(self, path):
        return _request("GET", path)

    def post(self, path, body):
        return _request("POST", path, body)

    def delete(self, path):
        return _request("DELETE", path)

    @staticmethod
    def first(payload):
        data = payload.get("data") if isinstance(payload, dict) else None
        if isinstance(data, list):
            return data[0] if data else None
        return data

    @staticmethod
    def records(payload):
        data = payload.get("data") if isinstance(payload, dict) else None
        return data if isinstance(data, list) else []

    @staticmethod
    def id_of(record):
        return record.get("id") or record.get("_id") if isinstance(record, dict) else None


@pytest.fixture(scope="session")
def api():
    client = Api()
    status, _ = client.get("/api/metadata")
    if status != 200:
        pytest.skip(f"events API not reachable at {BASE_URL} (status {status}); run `make run`")
    return client


@pytest.fixture(scope="session")
def refs(api):
    """Real ids from the live data set for use as valid foreign keys."""
    out = {}
    for ent in ("account", "user", "event", "profile", "url"):
        rec = api.first(api.get(f"/api/{ent}")[1])
        out[ent] = api.id_of(rec)
    return out


@pytest.fixture
def cleanup(api):
    """Track records created during a test and delete them on teardown."""
    created = []
    yield created
    for entity, rec_id in created:
        if rec_id:
            api.delete(f"/api/{entity}/{rec_id}")
