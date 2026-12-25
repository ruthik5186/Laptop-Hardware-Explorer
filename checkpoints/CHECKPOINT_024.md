# Checkpoint 024 — Hardware catalog and evidence rules

2026-12-25 UTC · Branch `work` · Follows [023](CHECKPOINT_023.md) at `537f54e`.

Phase 1 remains closed with accepted limits. Phase 2 is in progress. The [version 2 catalog](../architecture/catalog.json) covers 55 records, 127 claims and 14 conceptual relationships. The [coverage matrix](../architecture/ASSEMBLY_COVERAGE.md) lists assembly IDs and 59 property definitions. Coverage includes optional, sales-only and unknown entries. It does not verify every installed part.

The [database contract](../architecture/COMPONENT_DATABASE.md) maps seven scopes to the six evidence classifications. It preserves Windows text separately from photographs, explains unknown values and records the sales-memory and SPD discrepancies. The offline checker passed 13 cases, schema and graph checks. The v1 example remains available for comparison.

Resume with the [Phase 2 checklist](../architecture/PHASE_2_CHECKLIST.md). Define lesson, scenario and asset bindings for a memory read, startup and a thermal fault. Test source links, fallback text and unsupported placement before architecture review. No application implementation or deployment has started.
