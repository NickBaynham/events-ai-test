"""One-shot recorder: capture live read-only responses from the events API
into responses.json for /tc:learn-from-api. Read-only (GET only)."""
import json
import urllib.request
import urllib.error
from pathlib import Path

BASE = "http://127.0.0.1:5500"
RESOURCES = [
    "account", "crawl", "event", "profile",
    "tagaffinity", "url", "user", "userevent",
]
OUT = Path(__file__).parent / "responses.json"


def get(path):
    url = BASE + path
    req = urllib.request.Request(url, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=8) as resp:
            raw = resp.read().decode("utf-8")
            status = resp.status
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", "replace")
        status = e.code
    try:
        body = json.loads(raw)
    except json.JSONDecodeError:
        body = raw
    return {"method": "GET", "path": path, "status": status,
            "headers": {}, "body": body}


def first_id(body):
    """Find the first record id from a list-response body."""
    items = None
    if isinstance(body, list):
        items = body
    elif isinstance(body, dict):
        for k in ("items", "data", "results"):
            if isinstance(body.get(k), list):
                items = body[k]
                break
        if items is None:
            # maybe the dict itself maps to a list under the resource name
            for v in body.values():
                if isinstance(v, list):
                    items = v
                    break
    if not items:
        return None
    rec = items[0]
    if not isinstance(rec, dict):
        return None
    for k in ("id", "_id", "entity_id", "uuid"):
        if k in rec:
            return rec[k]
    return None


def main():
    recordings = [get("/api/metadata")]
    for r in RESOURCES:
        list_rec = get(f"/api/{r}")
        recordings.append(list_rec)
        rid = first_id(list_rec["body"])
        if rid is not None:
            recordings.append(get(f"/api/{r}/{rid}"))
    OUT.write_text(json.dumps(recordings, indent=2), encoding="utf-8")
    # console summary
    for rec in recordings:
        keys = ""
        b = rec["body"]
        if isinstance(b, dict):
            keys = ",".join(list(b.keys())[:6])
        elif isinstance(b, list):
            keys = f"[list len={len(b)}]"
        print(f"{rec['status']} {rec['path']:32} {keys}")
    print(f"\nwrote {len(recordings)} recordings to {OUT}")


if __name__ == "__main__":
    main()
