"""Offline Phase 2 design checks. Requires Python 3.10+ and jsonschema 4."""
import json
import re
from graphlib import TopologicalSorter
from pathlib import Path

from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parent


def load(filename):
    return json.loads((ROOT / filename).read_text(encoding="utf-8"))


def check_conflict(row, index):
    claims = index.get(row["component"], {}).get("claims", [])
    pairs = {(c["key"], c["source"]) for c in claims
             if c["key"] in row["keys"] and c["source"] in row["sources"]}
    return ({k for k, _ in pairs} == set(row["keys"])
            and {s for _, s in pairs} == set(row["sources"]))


def main():
    schema = load("catalog.schema.json")
    Draft202012Validator.check_schema(schema)
    validator = Draft202012Validator(schema)
    db = load("catalog.json")
    validator.validate(db)
    index = {c["id"]: c for c in db["components"]}
    assert len(index) == len(db["components"])
    coverage = (ROOT / "ASSEMBLY_COVERAGE.md").read_text(encoding="utf-8")
    ids = re.findall(r"^\| `([a-z0-9-]+)`", coverage.split("## Property")[0], re.M)
    assert sorted(ids) == sorted(index)
    citations = " ".join((ROOT.parent / "research" / f).read_text(encoding="utf-8")
                         for f in ["SOURCE_REGISTER.md", "EVIDENCE_TABLE.md"])
    sources = set(re.findall(r"\b[SU]\d{2,}\b", citations))
    for item in index.values():
        keys = set()
        for claim in item["claims"]:
            assert claim["source"] in sources
            key = tuple(claim[k] for k in ("key", "scope", "source", "locator"))
            assert key not in keys, (item["id"], key)
            keys.add(key)
    graph = TopologicalSorter()
    for edge in db["relationships"]:
        a, b = edge["origin"], edge["target"]
        assert a in index and b in index and a != b
        assert edge["source"] in sources
        if edge["kind"] == "contains":
            graph.add(b, a)
    graph.prepare()
    for conflict in db["conflicts"]:
        assert check_conflict(conflict, index), conflict

    cases = load("catalog.cases.json")
    for case in cases:
        if "conflict" in case:
            row = db["conflicts"][case["conflict"]] | case["patch"]
            valid = (validator.evolve(schema=schema["$defs"]["conflict"]).is_valid(row)
                     and check_conflict(row, index))
        else:
            row, = [c for c in index[case["id"]]["claims"]
                    if c["key"] == case["key"] and c["scope"] == case["scope"]]
            valid = validator.evolve(schema=schema["$defs"]["claim"]).is_valid(row | case["patch"])
        assert valid == case["valid"], case["case"]
    print(f'{len(index)} records, {sum(len(c["claims"]) for c in index.values())} claims, '
          f'{len(db["relationships"])} edges, {len(cases)} cases passed')


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run without Python optimization to enable all checks")
    main()
