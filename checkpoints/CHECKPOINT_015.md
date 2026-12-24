# Checkpoint 015 — Device communication and charging

2026-12-24 UTC · Branch `work` · Follows [014](CHECKPOINT_014.md) at `74eced8`.

**Phase 1 remains in progress.** The [inventory](../research/HARDWARE_INVENTORY.md) still records the Lenovo E41-55 82FJ00A0IH, Ryzen 3 3250U, 16 GB RAM, Toshiba MQ04ABF100 and 45 W adapter. This checkpoint adds published research. No new measurements or device photos were collected.

## What changed

- [PCIe, NVMe and USB](../research/PCIE_NVME_USB.md) traces a hypothetical 4 KiB NVMe read, distinguishing PCIe responses from NVMe command status. It also explains USB enumeration, endpoint zero and four transfer types. The observed HDD uses SATA. USB-C remains classified as data only under S01.
- [Board power and charging](../research/BOARD_POWER_AND_CHARGING.md) connects source selection, regulated supplies, charging and pack protection. A worked example shows how system load can reduce available charging power. The recorded 45 W adapter does not satisfy Lenovo's stated 65 W Rapid Charge requirement.
- [Evidence](../research/EVIDENCE_TABLE.md) N18–N27 and Q03 draws on [sources](../research/SOURCE_REGISTER.md) S36–S46 and S11. The TI parts are examples. Actual ICs, rail sequencing, battery identity, control policy and bus routing remain unknown.

## Resume here

The [checklist](../research/PHASE_1_CHECKLIST.md) records the general R4 and R5 lessons as complete. Finish R6 cooling details alongside R7 assemblies. Continue R8 diagnostics, R9 factory configuration and R10 conflict review. The CPU revision and device evidence gaps remain open. Consolidated review and Phase 1 acceptance are pending.
