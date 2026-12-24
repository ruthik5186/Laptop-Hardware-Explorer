# Checkpoint 013 — Ryzen 3 3250U architecture

2026-12-24 UTC · Branch `work` · Follows [012](CHECKPOINT_012.md) at `837314e`.

**Phase 1 remains in progress.** The [inventory](../research/HARDWARE_INVENTORY.md) still records the Lenovo E41-55 82FJ00A0IH, Ryzen 3 3250U, 16 GB and Toshiba MQ04ABF100. This update uses published research. No new device capture or owner acceptance was recorded.

## What changed

The [CPU comparison](../research/RYZEN_3250U_ARCHITECTURE.md) connects AMD's Dali designation to Family 17h Model 20h through libcpuid. AMD's A1 reference matches the core count and all three cache totals. The library accepts multiple steppings, so the exact revision remains open. The earlier-model optimization guide supports an execution example only.

The [protocol and power notes](../research/PROTOCOL_AND_POWER_FOUNDATIONS.md) now explain PCIe training, a CMOS inverter and thermal resistance. The [evidence table](../research/EVIDENCE_TABLE.md) records X03–X07 and N12–N14 against [sources](../research/SOURCE_REGISTER.md) S20–S25.

## Resume here

Follow the [checklist](../research/PHASE_1_CHECKLIST.md). Next independent topics are DDR4 cells and ranks, HDD mechanics versus SSDs, SATA commands and PCIe transactions. Continue assembly, charging and diagnostic lessons. Keep R1 conditional pending direct AMD mapping or device revision evidence (D16). Module details, factory BOM, board routing and installed variants remain unresolved. Application design and implementation have not begun.
