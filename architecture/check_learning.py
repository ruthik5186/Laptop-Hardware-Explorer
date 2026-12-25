"""Check Phase 2 learning contracts offline with Python 3.10+ and jsonschema 4."""
import json
import re
from copy import deepcopy
from pathlib import Path

from jsonschema import Draft202012Validator, ValidationError

ROOT = Path(__file__).resolve().parent
MODES = ("beginner", "engineering")
EXPECTED = {
    "memory-read": {"load local", "load select read return", "load select activate read return"},
    "startup": {"post choose halt", "post choose manager loader kernel"},
    "thermal-fault": {"heat poor compare", "heat conduct reject compare", "heat conduct restrict compare"},
}


def load(name):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def index(rows, key="id"):
    result = {row[key]: row for row in rows}
    assert len(result) == len(rows), f"Duplicate {key}"
    return result


def paths(scenario, bindings, sources):
    steps = index(scenario["steps"])
    seen = set()

    def walk(key, history):
        assert key in steps and key not in history, (key, history)
        step = steps[key]
        history = history + [key]
        seen.add(key)
        assert set(step["focus"]) <= bindings.keys(), key
        assert set(step["evidence"]) <= sources, key
        choices = index(step["choices"], "action")
        if not choices:
            yield " ".join(history)
        for choice in choices.values():
            yield from walk(choice["target"], history)

    routes = set(walk(scenario["start"], []))
    assert seen == steps.keys(), "Unreachable step"
    return routes


def validate(data, schema, catalog, sources):
    schema.validate(data)
    assert (data["mtm"], data["catalogVersion"]) == (catalog["mtm"], catalog["version"])
    components = index(catalog["components"])
    bindings = index(data["bindings"], "component")
    lessons = index(data["lessons"])
    scenarios = index(data["scenarios"])
    assert index(lessons.values(), "scenario").keys() == scenarios.keys() == EXPECTED.keys()
    assert set(bindings) == {c for s in scenarios.values() for step in s["steps"] for c in step["focus"]}
    for key, binding in bindings.items():
        assert key in components and binding["evidence"] in sources
        if binding["node"]:
            assert binding["node"] == "study_" + key
            assert any(c["scope"] == "observed" for c in components[key]["claims"])
    count = 0
    for name, scenario in scenarios.items():
        routes = paths(scenario, bindings, sources)
        assert routes == EXPECTED[name], name
        steps = index(scenario["steps"])
        for route in routes:
            for mode in MODES:
                for key in route.split():
                    step = steps[key]
                    labels = [bindings[c]["label"][mode] for c in step["focus"]]
                    assert all(labels) and step["transcript"][mode].strip()
                    assert all(c["label"][mode].strip() for c in step["choices"])
                count += 1
    return count


def main():
    data = load("learning.json")
    spec = load("learning.schema.json")
    Draft202012Validator.check_schema(spec)
    register = (ROOT.parent / "research/EVIDENCE_TABLE.md").read_text(encoding="utf-8")
    sources = set(re.findall(r"^\| ([A-Z]\d{2}(?:–[A-Z]\d{2})?) \|", register, re.M))
    args = Draft202012Validator(spec), load("catalog.json"), sources
    count = validate(data, *args)
    cases = [
        ("lessons.0.objective.beginner", " "),
        ("lessons.1.scenario", "missing"),
        ("scenarios.0.steps.0.transcript.engineering", ""),
        ("scenarios.0.steps.0.focus.0", "missing"),
        ("scenarios.1.steps.0.evidence.0", "X99"),
        ("scenarios.2.steps.0.choices.0.target", "missing"),
        ("scenarios.0.steps.0.choices.0.target", "load"),
        ("scenarios.0.steps.0.choices.1.action", "hit"),
        ("scenarios.1.start", "choose"),
        ("bindings.0.placement", "installed"),
        ("bindings.0.node", "study_hdd"),
        ("bindings.4.node", "study_uefi"),
    ]
    for path, value in cases:
        bad = deepcopy(data)
        row = bad
        *parents, key = [int(x) if x.isdigit() else x for x in path.split(".")]
        for parent in parents:
            row = row[parent]
        row[key] = value
        try:
            validate(bad, *args)
        except (AssertionError, ValidationError):
            continue
        raise ValueError(f"Accepted invalid change at {path}")
    print(f"{count} mode/path transcripts checked, {len(cases)} invalid mutations rejected")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run without Python optimization")
    main()
