# Inside My Laptop — Current checkpoint 016

Current handoff: [checkpoints/CHECKPOINT_016.md](checkpoints/CHECKPOINT_016.md). Consolidated 2026-12-24 (workspace UTC).

**Phase 1 remains incomplete. No application implementation or owner approval is claimed.**

Start with [README.md](README.md), [current inventory](research/HARDWARE_INVENTORY.md), [evidence register](research/EVIDENCE_TABLE.md) and [Phase 1 checklist](research/PHASE_1_CHECKLIST.md).

Current observed device remains Lenovo E41-55 MTM **82FJ00A0IH**, Ryzen 3 3250U, **16 GB RAM**, Toshiba MQ04ABF100, UEFI FECN18WW V1.03 and 45 W adapter. Owner reports Windows 10 and no replacements. No new personal images or device measurements were collected.

Checkpoint 016 adds the [assembly guide](research/ASSEMBLIES.md) and closes the general cooling and assembly lessons. Device-specific variants remain open. Next priorities are diagnostics, factory configuration and evidence review.

Checkpoint 015 adds [PCIe transactions, NVMe queues and USB transfers](research/PCIE_NVME_USB.md) and [board power and charging](research/BOARD_POWER_AND_CHARGING.md). These examples explain the mechanisms. The installed controllers, rail sequence and battery policy remain unverified.

Checkpoint 012 resolves the Toshiba model-datasheet gap: manufacturer-linked documents explicitly cover MQ04ABF100 and substantiate its 1 TB, 5400 rpm, 128 MiB, SATA up to 6 Gbit/s, 512e, drive-managed SMR and 7 mm ratings. These are model specifications, not actual health/performance measurements.

DDR4 research now covers bank organization, burst operations, ACTIVATE/PRECHARGE/REFRESH, CAS latency and conditional calculations, using a clearly labelled Alliance example datasheet. Actual module identity, ranks and channel mode remain unknown.

Checkpoint 013 adds a [Ryzen architecture comparison](research/RYZEN_3250U_ARCHITECTURE.md), PCIe training, CMOS and cooling research. AMD Model 20h A1 matches the published cache totals. The laptop revision remains unconfirmed. Phase 1's remaining items and Phase 2 design work remain listed in the checklist.

Checkpoint 014 expands [DDR4 cells and ranks](research/DDR4_FOUNDATIONS.md) and adds [HDD mechanics, SSD comparisons and SATA communication](research/STORAGE_PATHS.md). The installed module layout and active SATA settings remain unknown.

Old checkpoints retain historical “Toshiba datasheet missing” and 8 GB statements. Use current documents. The final chat reports the actual pushed commit; this pointer alone does not certify publication.
