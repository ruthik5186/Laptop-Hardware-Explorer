# Inside My Laptop — Current checkpoint 012

Current handoff: [checkpoints/CHECKPOINT_012.md](checkpoints/CHECKPOINT_012.md). Consolidated 2026-12-24 (workspace UTC); new sources were retrieved 2026-12-23 before the session interruption.

**Phase 1 remains incomplete. No application implementation or owner approval is claimed.**

Start with [README.md](README.md), [current inventory](research/HARDWARE_INVENTORY.md), [evidence register](research/EVIDENCE_TABLE.md) and [Phase 1 checklist](research/PHASE_1_CHECKLIST.md).

Current observed device remains Lenovo E41-55 MTM **82FJ00A0IH**, Ryzen 3 3250U, **16 GB RAM**, Toshiba MQ04ABF100, UEFI FECN18WW V1.03 and 45 W adapter. Owner reports Windows 10 and no replacements. No new personal images or device measurements were collected.

Checkpoint 012 resolves the Toshiba model-datasheet gap: manufacturer-linked documents explicitly cover MQ04ABF100 and substantiate its 1 TB, 5400 rpm, 128 MiB, SATA up to 6 Gbit/s, 512e, drive-managed SMR and 7 mm ratings. These are model specifications, not actual health/performance measurements.

DDR4 research now covers bank organization, burst operations, ACTIVATE/PRECHARGE/REFRESH, CAS latency and conditional calculations, using a clearly labelled Alliance example datasheet. Actual module identity, ranks and channel mode remain unknown.

The CPU note adds a general execution/ISA model and AMD generation-applicability cautions. An applicable detailed Dali/3250U microarchitecture source remains unresolved. Phase 1's remaining items and Phase 2 design work remain listed in the checklist.

Old checkpoints retain historical “Toshiba datasheet missing” and 8 GB statements. Use current documents. The final chat reports the actual pushed commit; this pointer alone does not certify publication.
