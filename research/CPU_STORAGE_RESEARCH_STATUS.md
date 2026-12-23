> Historical research note/request. For current status use [HARDWARE_INVENTORY.md](HARDWARE_INVENTORY.md), [EVIDENCE_TABLE.md](EVIDENCE_TABLE.md) and [PHASE_1_CHECKLIST.md](PHASE_1_CHECKLIST.md). Earlier 8 GB or missing-identity statements are superseded by checkpoint 006 observations; do not repeat already fulfilled evidence requests.

# CPU and storage research continuation — checkpoint 007

## Evidence boundary

No new CPU microarchitecture manual or Toshiba MQ04ABF100 datasheet was successfully retrieved in this session. Do not mark this research complete. Existing verified AMD product specifications (S03) and the owner-observed drive model (D05) remain valid; failed candidate URLs below are not citations for technical claims.

## Source-backed architecture baseline

Official AMD S03: https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-3000-series/amd-ryzen-3-3250u.html ; Specifications, Connectivity and Graphics Capabilities sections, retrieved in checkpoint 004.

- Manufacturer verified: two physical CPU cores and four threads. Educational interpretation: four logical processors must not be drawn as four independent physical cores.
- Manufacturer verified: 192 KB L1, 1 MB L2 and 4 MB L3 cache. These are published totals; per-core partitioning, associativity, latency and instruction/data split remain unverified in this research.
- Manufacturer verified: two DDR4 memory channels, up to 2400 MT/s, PCIe 3.0, integrated Radeon graphics with published graphics core count 3. Physical motherboard lane routing is unknown; CPU channel capability does not prove current dual-channel operation.
- Manufacturer verified: 15 W default TDP and 12–25 W configurable TDP. Neither is a measurement of the owner's consumption or a verified Lenovo firmware setting.

Engineering inference for a later educational block diagram: CPU execution resources access the memory hierarchy; integrated graphics and the CPU operate within the SoC platform; external storage is accessed through the platform's storage interface. Show only documented capabilities and explicitly mark the diagram conceptual. Do not assign board net names, register addresses, lane allocations, internal interconnect topology or voltage rails.

## Toshiba model-specific boundary

Owner Device Manager screenshot identifies TOSHIBA MQ04ABF100 (D05). Lenovo platform PSREF establishes SATA HDD support, but does not identify this drive's own manufacturer specification. Capacity, spindle speed, buffer size, recording technology, sector format, platter/head count, thickness, power and acoustic ratings remain unverified here. Do not infer them from the model string or substitute retail L200 specifications without an official cross-reference.

## Retrieval log — 2026-12-23 workspace clock

| Official-host candidate | Observed result | Consequence |
|---|---|---|
| https://docs.amd.com/v/u/en-US/55723 | HTML application shell | Manual content not verified |
| https://www.amd.com/content/dam/amd/en/documents/processor-tech-docs/software-optimization-guides/55723.pdf | HTML instead of PDF | No guide claims extracted |
| https://www.amd.com/content/dam/amd/en/documents/processor-tech-docs/software-optimization-guides/55723_SOG_Fam_17h_Processors_3.00.pdf | HTML titled 404 Page Not Found | Guessed path invalid; not proof document unavailable elsewhere |
| https://www.amd.com/content/dam/amd/en/documents/processor-tech-docs/programmer-references/24592.pdf | HTML instead of PDF | No ISA manual verified |
| https://toshiba.semicon-storage.com/ap-en/storage/product/data-storage-products/client-hdd/mq04ab-series.html | No matching model/specification text found | No model-specific evidence extracted |
| https://toshiba.semicon-storage.com/content/dam/toshiba-ss-v3/master/en/storage/product/data-storage-products/client-hdd/mq04ab-series/Client_HDD_MQ04AB_Product_Overview.pdf | HTML instead of PDF | Candidate is not a verified datasheet |
| https://storage.toshiba.com/docs/internal-specialty-documents/mq04ab-series-product-overview.pdf | HTML instead of PDF | Candidate is not a verified datasheet |
| https://www.toshiba-storage.com/products/mq04ab-series/ | HTML without matching model specifications | No technical claims extracted |

## Next research action

Locate manufacturer-linked downloads via official document catalogs rather than repeating guessed paths. Verify manual title/revision and applicability to Dali/3250U before importing family-level microarchitecture details. For Toshiba, require an explicit MQ04ABF100 column or model mapping. Retain failed paths to avoid repeating them across accounts. Existing SPD/module and board-photo evidence requests remain relevant; this retrieval problem does not require laptop disassembly.
