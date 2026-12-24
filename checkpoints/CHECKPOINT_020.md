# Checkpoint 020 — Owner-supplied Windows evidence

2026-12-24 UTC · Branch `work` · Follows [019](CHECKPOINT_019.md) at `8253bd8`.

**Phase 1 ready for review.** The owner provided the Windows check output. [Device results U07](../research/DEVICE_RESULTS.md) preserve relevant fields without the account prompt.

- The Ryzen 3 3250U reports Family 17h Model 18h stepping 1. Model 20h A1 remains a comparison only.
- Windows reports two Samsung M471A1K43EB1-CWE 8 GiB modules configured at 2400 with one rank reported per module. The duplicated DIMM 0 label does not identify the sockets. Lenovo lists one 8 GB module for sale. History remains unknown.
- Windows identifies Realtek 8822CE, active display CMN14D6, battery LNV-5B10 and board LNVNB161216 with Version No DPK. Battery capacities are blank.
- The Toshiba MQ04ABF100 reports firmware JU0A2E. The storage provider reports SATA HDD Healthy. The size difference fits geometry rounding. No SSD appears in this output.

Use the [report](../research/PHASE_1_REPORT.md) and [checklist](../research/PHASE_1_CHECKLIST.md). For channel-specific illustrations, an existing memory-controller report would help. Exact board reproduction still needs board evidence. No repeat of the Windows check is needed. Owner acceptance remains pending.
