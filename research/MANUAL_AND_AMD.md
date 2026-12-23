> Historical research note/request. For current status use [HARDWARE_INVENTORY.md](HARDWARE_INVENTORY.md), [EVIDENCE_TABLE.md](EVIDENCE_TABLE.md) and [PHASE_1_CHECKLIST.md](PHASE_1_CHECKLIST.md). Earlier 8 GB or missing-identity statements are superseded by checkpoint 006 observations; do not repeat already fulfilled evidence requests.

# Phase 1: maintenance manual and AMD verification

Retrieved 2026-12-23 (workspace UTC). Exact target remains 82FJ00A0IH.

## Sources

S02: Lenovo E41-55 Hardware Maintenance Manual, First Edition, September 2020.
https://download.lenovo.com/consumer/mobiles_pub/e41_55_hmm.pdf
Printed page 23 identifies MT 82FJ and 82FK (mainland China). This establishes machine-type applicability, not the installed parts of MTM 82FJ00A0IH.

S03: AMD Ryzen 3 3250U Drivers and Downloads, Specifications section (no document revision displayed).
https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-3000-series/amd-ryzen-3-3250u.html

## Evidence table

| ID | Claim | Classification | Source/location | Applicability and limits |
|---|---|---|---|---|
| H01 | E41-55 manual covers MT 82FJ | Manufacturer verified | S02 p23 | Exact machine type, not exact SKU BOM |
| H02 | HDD/bracket and memory module/bracket are documented service assemblies | Platform-level specification | S02 pp36–37 | Does not establish installed module count or drive model |
| H03 | M.2 2280 and 2242 service procedures exist for selected models | Platform-level specification | S02 pp38–39 | PSREF S01 lists 2242; exact-MTM 2280 compatibility unresolved |
| H04 | Heat sink, thermal fan, CMOS battery and built-in battery are documented assemblies | Platform-level specification | S02 pp39–41 | No exact FRU or physical unit verified |
| H05 | WLAN, speakers, DC-in cable and system board have service procedures | Platform-level specification | S02 pp43–48 | Illustrations are family service references, not photographs of the owner's board |
| A01 | 3250U: Dali codename, 2 CPU cores, 4 threads, 2.6 GHz base, up to 3.5 GHz boost | Manufacturer verified | S03 Specifications | Processor specification; installed CPU remains owner-reported |
| A02 | 192 KB L1, 1 MB L2, 4 MB L3 | Manufacturer verified | S03 Specifications | Totals as published; no undocumented cache partition asserted |
| A03 | 15 W default TDP; 12–25 W configurable TDP | Manufacturer verified | S03 Specifications | Not measured power consumption; Lenovo's configured value unknown |
| A04 | 14 nm CPU technology; FP5 package/socket designation; 95°C Tjmax | Manufacturer verified | S03 Specifications | Tjmax is not a recommended sustained operating temperature |
| A05 | PCIe 3.0; DDR4, two memory channels, up to 2400 MT/s | Manufacturer verified | S03 Connectivity | Does not establish board lane routing or active memory channel mode |
| A06 | Radeon graphics, graphics core count 3, 1200 MHz graphics frequency | Manufacturer verified | S03 Graphics Capabilities | Preserve AMD terminology; no unsupported shader count inferred |

## Exact MTM investigation

The prior exact-MTM PSREF detail lookup did not expose a SKU record in retrieved HTML. A further candidate PDF URL, https://psref.lenovo.com/syspool/Sys/PDF/Lenovo/Lenovo_E41_55/Lenovo_E41_55_82FJ00A0IH.pdf, returned HTML rather than a specification PDF. This candidate is not evidence. Exact SKU verification remains unresolved, not disproved.

Next evidence needed: an official exact-MTM record or Lenovo parts lookup tied to the device, with identifiers kept private; owner system report and memory/storage identifiers. No serial number should be committed to GitHub.

## Interpretation for the project

The processor's documented memory channels and integrated graphics provide a source-backed foundation for later educational architecture. Actual motherboard interconnects, voltage rails, chip markings and BIOS/EC identifiers remain unknown. A service manual is not a circuit schematic. Detailed instruction execution and Zen microarchitecture still require appropriate architecture sources; this product specification alone does not complete that research.

## Remaining Phase 1 work

Exact SKU BOM; installed hardware confirmation; architecture-level AMD documentation; motherboard revision and IC identification; source-backed power/data pathways. Phase 1 remains incomplete. No application coding has begun.
