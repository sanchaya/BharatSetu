"""Offline candidate processing; never publishes atlas records."""
import hashlib
import json
from urllib.parse import urlsplit

def normalize(source_id, records):
    result = {}
    for raw in records:
        external_id = raw["id"]
        label = raw["label"]
        url = raw["url"]
        if not all(isinstance(x, str) and x.strip() for x in (source_id, external_id, label, url)):
            raise ValueError("Missing candidate identity")
        parsed = urlsplit(url)
        if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password:
            raise ValueError("Invalid provenance URL")
        if external_id in result:
            raise ValueError("Duplicate external identifier")
        digest = hashlib.sha256(json.dumps(raw, sort_keys=True, ensure_ascii=False, separators=(",", ":"), allow_nan=False).encode("utf-8")).hexdigest()
        result[external_id] = dict(source_id=source_id, external_id=external_id, source_url=url, label=label, status="unverified", payload_sha256=digest)
    return [result[k] for k in sorted(result)]

def changes(previous, current):
    def index(records):
        result = {}
        for record in records:
            key = (record["source_id"], record["external_id"])
            if key in result:
                raise ValueError("Duplicate candidate")
            result[key] = record
        return result
    old, new = index(previous), index(current)
    return {"added": [new[k] for k in sorted(new.keys()-old.keys())],
            "changed": [new[k] for k in sorted(new.keys() & old.keys()) if new[k] != old[k]],
            "missing": [old[k] for k in sorted(old.keys()-new.keys())]}
