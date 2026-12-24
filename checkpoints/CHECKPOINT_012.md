# Inside My Laptop — Checkpoint 012

Sources retrieved 2026-12-23; resumed/consolidated 2026-12-24 (workspace UTC). Starting remote work commit: f112a875fd2e937ec193fc72ab5fb4758ac45ed6. Phase 1 remains incomplete; no application coding.

## Completed

1. Followed Toshiba's current manufacturer navigation: storage → internal/specialty PC drives → MQ04AB series → linked product overview/manual. Both PDFs explicitly cover MQ04ABF100. Added S14–S16 and T01–T08; the earlier model-datasheet retrieval gap is resolved for these ratings.
2. Added research/TOSHIBA_MQ04ABF100.md: 1 TB decimal, SATA up to 6 Gbit/s, 5400 rpm, 5.56 ms average latency, 128 MiB buffer, host 512 B / disk 4096 B, drive-managed SMR, 7 mm height and qualified power/acoustic ratings. Kept actual performance, condition, firmware and internal construction unknown.
3. Followed Alliance Memory's DDR4 catalog/product link to its AS4C1G8D4B / AS4C512M16D4B datasheet, Rev1.0 September 2024. Read relevant sections and added S17/M01–M06 in research/DDR4_FOUNDATIONS.md. This is a general example, not the installed memory identity. Documented bank groups, bursts, refresh, command timing, CAS versus total latency and conditional arithmetic.
4. Added research/CPU_ARCHITECTURE_BASELINE.md using AMD's generation page S18 and the general Computation Structures ISA lesson S19. Added X01–X02. Do not infer mobile 3250U microarchitecture from desktop Ryzen 3000 or later Zen material. No applicable detailed Dali manual was obtained.
5. Updated current inventory, evidence/source registers, checklist, README and handoff; marked older protocol/data-flow statements superseded where necessary. Added Q01/Q02 derived calculations with explicit assumptions.

## Device facts and unresolved questions

Preserve photograph-corroborated E41-55 MTM 82FJ00A0IH and screenshot-observed 16 GB RAM, Ryzen 3 3250U, Toshiba MQ04ABF100, UEFI firmware and labelled 45 W adapter. Those observations are inherited from checkpoint 006; no new photos, tests or hardware reports were collected. Owner reports Windows 10 and no replacements.

Still unknown: per-module RAM identity/capacity/ranks/timings/channel mode; exact factory BOM; board revision/FRU and chips/rails/routes; actual battery/WLAN/panel variants; HDD health/link speed/firmware/partitions and platter/head count. Public datasheet values do not constitute measurements.

CPU pipeline/cache partitioning/execution widths and exact generation applicability remain unverified. DDR4 cell/rank/module lessons, HDD mechanics/SSD comparison and detailed SATA/PCIe research still need expansion. Other Phase 1 checklist items and Phase 2 architecture remain open. No owner acceptance of deferred scope or implementation approval is recorded.

## Verification and handoff

Source titles/revisions, exact HDD model columns and relevant page references were checked; key PDF pages were visually inspected. Only paraphrased notes/citations are committed, not original personal images or full manufacturer PDFs. Local Markdown links, table structure, code fences, source IDs S01–S19, current-status consistency and the derived calculation examples were checked successfully. No application tests were needed for this documentation-only change.

Continue from README.md and research/PHASE_1_CHECKLIST.md. Reuse the now-working S14–S17 manufacturer paths; do not keep treating the Toshiba or generic DDR4 documents as missing. Pursue an applicable CPU architecture source without importing unsupported details. Keep observations, manufacturer ratings and engineering inference separate.

Repository: https://github.com/ruthik5186/Laptop-Hardware-Explorer ; branch work. Final chat records the actual pushed commit. This package transfers documents, not credentials or a live Cloud environment.
