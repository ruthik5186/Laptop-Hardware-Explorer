# Checkpoint 021 — LaptopCheck findings

2026-12-24 UTC · Branch `work` · Follows [020](CHECKPOINT_020.md) at `652d14d`.

**Phase 1 ready for owner review.** [LaptopCheck U08](../research/DEVICE_RESULTS.md#laptopcheck-follow-up-u08) supplements the earlier Windows evidence for Lenovo E41-55 82FJ00A0IH.

- **D10** — Each of channels A and B reports one 8 GiB Samsung module configured at 2400 MT/s. Active dual-channel operation remains unverified. Keep the firmware's legacy 64 GiB array value separate from Lenovo's tested 32 GB.
- **D11** — WMI and registry agree on LNVNB161216 and No DPK. BIOS FECN18WW(V1.03) and EC 1.18 agree with D06. Physical PCB revision and board FRU remain unknown.
- **D12** — The powercfg report supplies the capacities missing from U07. SMP LNV-5B10 reports 45.28 Wh design, 39.63 Wh full and 1,096 cycles. Calculated retention is 87.52% and estimated wear is 12.48%.
- **D15** — Windows offers S3, Hibernate and Fast Startup. Firmware rules out S1, S2 and Modern Standby. The hypervisor prevents Hybrid Sleep in this configuration.

Review the [report](../research/PHASE_1_REPORT.md) and [checklist](../research/PHASE_1_CHECKLIST.md). A controller reading would resolve active channel mode. Exact board mapping requires matching part records or markings. Neither is needed for the functional lessons. Owner acceptance remains pending.
