# Checkpoint 019 — CPU evidence correction and priority checks

2026-12-24 UTC · Branch `work` · Follows [018](CHECKPOINT_018.md) at `a82a7f1`.

**Phase 1 remains ready for review.** The [report](../research/PHASE_1_REPORT.md) retains 16 GB as observed and 1 × 8 GB as the original sales configuration. No new owner measurements or approval were received.

## What changed

[CPU comparison](../research/RYZEN_3250U_ARCHITECTURE.md) X08–X09 revises X03. Ten public Geekbench 6 records matching Lenovo 82FJ, LNVNB161216 and Ryzen 3 3250U show Family 23 Model 24 Stepping 1 in decimal. That is Model 18h. Cache totals also agree with the separate Model 20h A1 manual, so the totals cannot distinguish revisions. Retain S21 as an example only. Reports can repeat hardware and do not identify this unit.

## What matters next

1. D16 and D10 affect the CPU and memory illustrations. The [Windows check](../research/DEVICE_CHECK.md) extracts selected fields for those and other variants. It was exercised with simulated providers under PowerShell 7 on Linux. Windows hardware results remain pending.
2. D11 and D14 matter for accurate board placement and wiring. Keep a functional map unless existing board images and applicable electrical documentation establish more.
3. Current variant IDs, health, sleep settings and unverified upgrade details can remain unknown for the introductory lessons. Revisit them before a unit-specific diagnosis, electrical simulation or compatibility recommendation.

[Checklist](../research/PHASE_1_CHECKLIST.md) · [Evidence](../research/EVIDENCE_TABLE.md) · [Sources S74–S81](../research/SOURCE_REGISTER.md)
