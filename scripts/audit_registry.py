import json
from pathlib import Path
from urllib.parse import urlparse

def audit(data):
    if data.get("version") != 1 or not isinstance(data.get("sources"), list):
        raise ValueError("Invalid registry")
    seen = set()
    for source in data["sources"]:
        key = source["id"]
        if not isinstance(key, str) or not key or key in seen:
            raise ValueError("Invalid or duplicate source ID")
        seen.add(key)
        url = urlparse(source["url"])
        if url.scheme != "https" or not url.hostname or url.username or url.password:
            raise ValueError("Invalid source URL")
        if type(source["enabled"]) is not bool:
            raise ValueError("Enabled must be boolean")
        if source["rights_review"] not in ("pending", "approved", "rejected"):
            raise ValueError("Invalid review status")
        if source["enabled"] and (source["rights_review"] != "approved" or not source.get("rights_reference") or not source.get("rate_limit")):
            raise ValueError("Enabled source requires rights approval and rate limit")
    return {"registered": len(seen), "enabled": sum(s["enabled"] for s in data["sources"])}

if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    print(json.dumps(audit(json.loads((root / "registry/sources.json").read_text(encoding="utf-8")))))
