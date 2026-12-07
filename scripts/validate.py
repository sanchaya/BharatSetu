import json
from pathlib import Path
from jsonschema import Draft202012Validator

def load(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))

sources = load("research/sources.json")
source_ids = {s["id"] for s in sources}
assert len(source_ids) == len(sources), "Duplicate source IDs"
for s in sources:
    Draft202012Validator(load("schemas/source.schema.json")).validate(s)
ports = set()
for filename, schema in [("ports", "port"), ("trade-routes", "trade-route")]:
    data = load(f"data/{filename}.geojson")
    assert data["type"] == "FeatureCollection"
    validator = Draft202012Validator(load(f"schemas/{schema}.schema.json"))
    ids = set()
    for feature in data["features"]:
        validator.validate(feature)
        p = feature["properties"]
        assert p["id"] not in ids, "Duplicate feature ID"
        ids.add(p["id"])
        assert p["start"] <= p["end"], "Invalid date range"
        assert all(e["source_id"] in source_ids for e in p["evidence"]), "Unknown source"
        if filename == "ports":
            ports.add(p["id"])
        else:
            assert p["origin_id"] in ports and p["destination_id"] in ports, "Unknown endpoint"
    print(f"{filename}: {len(ids)} features validated")
print("Validation complete; structural checks do not establish historical accuracy.")
