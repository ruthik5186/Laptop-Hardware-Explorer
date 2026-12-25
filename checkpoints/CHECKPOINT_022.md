# Checkpoint 022 — Active dual-channel memory verified

2026-12-25 UTC · Branch `work` · Follows [021](CHECKPOINT_021.md) at `929e72b`.

**Phase 1 ready for owner review.** [Six CPU-Z screenshots (U09)](../research/CPU_Z_RESULTS.md) resolve the main outstanding memory question.

- D10 confirms 16 GB DDR4 across two 64-bit channels. Both slots report 8 GB Samsung M471A1K43EB1-CWE. The 1197.6 MHz clock fits DDR4-2400 with 17-17-17-39 timings, tRC 56 and 1T. Full programmed profiles remain unavailable.
- D16 records Dali B1, 17h/18h stepping 1 and cache sizes and associativity directly from the CPU tab. No separate Caches tab is needed.
- D11 confirms firmware and chipset identifiers. The physical board revision and routing remain open. D04 records Radeon graphics with 1.99 GB DDR4 reported. Exact reserved-memory ownership remains open.

The [report](../research/PHASE_1_REPORT.md) and [checklist](../research/PHASE_1_CHECKLIST.md) now support showing both channels in the teaching model. No further screenshots are required for this scope. Owner acceptance of the remaining limits is pending.
