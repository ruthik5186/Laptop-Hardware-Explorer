> Historical research note/request. For current status use [HARDWARE_INVENTORY.md](HARDWARE_INVENTORY.md), [EVIDENCE_TABLE.md](EVIDENCE_TABLE.md) and [PHASE_1_CHECKLIST.md](PHASE_1_CHECKLIST.md). Earlier 8 GB or missing-identity statements are superseded by checkpoint 006 observations; do not repeat already fulfilled evidence requests.

# Phase 1 — verified platform findings

Source S01: Lenovo E41-55 PSREF, revision July 13, 2023, retrieved December 23, 2026 (workspace clock).
URL: https://psref.lenovo.com/syspool/Sys/PDF/Lenovo/Lenovo_E41_55/Lenovo_E41_55_Spec.pdf

All rows below are **Platform-level specification**, supported by Lenovo. This source covers multiple configurations and does not independently identify MTM 82FJ00A0IH or prove what is currently installed.

| ID | Verified statement | S01 page | Exact-device limitation |
|---|---|---|---|
| P01 | Ryzen 3 3250U offering: 2 cores, 4 threads, 2.6 GHz base, 3.5 GHz maximum, 1 MB L2 and 4 MB L3 cache, Radeon graphics | 2 | Installed CPU remains owner-reported; maximum frequency is not a sustained-frequency guarantee |
| P02 | AMD SoC platform | 2–3 | Board revision and chip identifiers unknown |
| P03 | Two DDR4 SO-DIMM slots, dual-channel capable, DDR4-2400, up to 32 GB | 3 | 8 GB installed total remains owner-reported; module count and active channel mode unknown; maximum is based on Lenovo tested offerings |
| P04 | Up to two drives: one 2.5-inch SATA HDD plus one M.2 2242 PCIe 3.0 x4 SSD | 3 | Does not prove an SSD is installed or mounting accessories are present |
| P05 | Listed HDD offerings: 500 GB/1 TB at 5400 RPM and 500 GB at 7200 RPM, SATA 6 Gb/s | 3 | Actual HDD capacity/model/RPM unverified |
| P06 | Listed NVMe SSD offerings up to 512 GB; PCIe 4.0 SSD offerings operate closer to PCIe 3.0 x4 because of platform limitations | 3 | Offering capacity is not established as an absolute electrical capacity limit |
| P07 | Realtek ALC3287 audio codec; one or two 1.5 W speakers depending on configuration | 3 | No photographed chip marking or exact speaker configuration |
| P08 | Integrated 45 Wh Li-polymer battery; Rapid Charge up to 80% in one hour with 65 W adapter | 3 | FRU unknown. See D07 for the 45 W adapter and U08 for capacity retention; charging claim conditional |
| P09 | 45 W or 65 W round-tip adapter offerings | 4 | Owner's adapter rating unknown |
| P10 | 14-inch non-touch TN display offerings: HD or FHD, 220 nits | 4 | Actual panel model/resolution unverified |
| P11 | Gigabit Ethernet; Wi-Fi 5 or Wi-Fi 6 M.2 card offerings | 5 | Actual wireless card unknown |
| P12 | USB-C 3.2 Gen 1 supports data transfer only; also USB-A 2.0, USB-A 3.2 Gen 1, HDMI 1.4b, audio jack, RJ-45 and power connector | 5 | Do not teach USB-C charging or DisplayPort output for this platform |
| P13 | Up to two independent displays: internal plus HDMI; documented HDMI output up to 1920×1080 at 60 Hz | 2 | Do not replace Lenovo's limit with a generic HDMI theoretical limit |

## Exact SKU and remaining investigation

The exact-MTM lookup candidate https://psref.lenovo.com/Detail/Lenovo/Lenovo_E41_55?M=82FJ00A0IH was fetched, but its returned HTML did not expose the MTM or configuration values searched for. It does not establish a confirmed SKU specification or prove the SKU is absent.

Still required: exact SKU record, applicable Hardware Maintenance Manual, official AMD architecture documentation, actual memory/SPD and storage identifiers, board revision and photographs. No board wiring, voltage rail, component location or chip identity beyond the cited platform audio specification is asserted. No website code created.
