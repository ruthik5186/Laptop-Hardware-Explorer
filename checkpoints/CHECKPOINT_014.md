# Checkpoint 014 — DDR4 and storage paths

2026-12-24 UTC · Branch `work` · Follows [013](CHECKPOINT_013.md) at `28f1581`.

**Phase 1 remains in progress.** The Lenovo E41-55 82FJ00A0IH record still shows a Ryzen 3 3250U, 16 GB RAM and Toshiba MQ04ABF100. No new unit measurements or photographs were collected.

## Findings

- [DDR4](../research/DDR4_FOUNDATIONS.md) connects cell charge and sense amplifiers to row timing. Two example modules show how extra ranks can increase capacity while retaining the same data width. Installed module sizes, ranks and active channel mode remain unresolved.
- [Storage paths](../research/STORAGE_PATHS.md) separates seek, rotation and transfer, compares HDD and NAND behavior, and follows an illustrative 4 KiB SATA read. Toshiba confirms a 5 V supply, differential signal pairs and queued commands. Actual controller mode, queue use, drive condition and link speed remain unknown.
- [Evidence](../research/EVIDENCE_TABLE.md) M07–M09, T09–T12 and N15–N17 uses [sources](../research/SOURCE_REGISTER.md) S26–S35 and additional sections of S16.

## Resume here

The [checklist](../research/PHASE_1_CHECKLIST.md) closes the general R2 and R3 lessons and the SATA part of R4. Next, trace PCIe requests, completions and NVMe queues. Continue R5–R10 and consolidate the research for review. The conditional Ryzen revision match from checkpoint 013 remains unchanged. Phase 1 review and application design are still pending.
