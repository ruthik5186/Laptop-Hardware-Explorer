> Historical research note/request. For current status use [HARDWARE_INVENTORY.md](HARDWARE_INVENTORY.md), [EVIDENCE_TABLE.md](EVIDENCE_TABLE.md) and [PHASE_1_CHECKLIST.md](PHASE_1_CHECKLIST.md). Earlier 8 GB or missing-identity statements are superseded by checkpoint 006 observations; do not repeat already fulfilled evidence requests.

# Source reconciliation and remaining Phase 1 research

Follow-up dated 2026-12-23 (workspace clock).

## Exact MTM verification

Additional lookup: https://psref.lenovo.com/Detail/Lenovo_E41_55?M=82FJ00A0IH . Retrieved HTML identified itself as Lenovo PSREF but did not expose the exact MTM or configuration in the searched text. This is a page-shell retrieval, not verification or proof the SKU is absent. Previous candidate paths are recorded in MANUAL_AND_AMD.md.

Status: MT 82FJ is manufacturer documented by S02 p23. Full MTM 82FJ00A0IH remains owner-reported. Factory configuration and current installed hardware must be tracked separately.

## Conflicting source details

| ID | Evidence | Conclusion | Category |
|---|---|---|---|
| R01 | S01 PSREF p5 specifies USB-C data transfer only; S02 HMM p22 includes USB-C AC-adapter checking text | Do not infer USB-C charging support from this service-manual passage. Retain PSREF data-only specification and flag manual inconsistency; no charging experiment requested | Platform-level specification with conflicting source caveat |
| R02 | S01 p3 lists M.2 2242; S02 pp38–39 covers 2280 and 2242 for selected models | Exact-MTM 2280 mounting/support remains unresolved; neither document establishes the owner's mounting hardware | Unknown / needs investigation |
| R03 | S03 supports two CPU memory channels; S01 lists two SO-DIMM slots | Neither establishes whether the owner's 8 GB uses one or two modules or operates dual-channel | Unknown / needs investigation |

S01: https://psref.lenovo.com/syspool/Sys/PDF/Lenovo/Lenovo_E41_55/Lenovo_E41_55_Spec.pdf (July 13, 2023).

S02: https://download.lenovo.com/consumer/mobiles_pub/e41_55_hmm.pdf (First Edition, September 2020).

S03: https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-3000-series/amd-ryzen-3-3250u.html (Specifications).

## Remaining research gates

| Area | Established | Missing / next evidence |
|---|---|---|
| Identity | Manufacturer manual covers 82FJ | Full MTM record plus redacted label/system SKU |
| CPU | Official product capabilities | Architecture-level sources for instruction execution, cache organization and power management; avoid treating product specs as a full architecture manual |
| Memory | Platform slots/type and CPU channel capability | Installed SPD/module records and active channel mode |
| HDD | Owner reports SATA HDD; platform supports it | Model string, then manufacturer datasheet and mechanical/interface details |
| Board | Applicable family maintenance illustrations | Actual FRU/revision, markings and suitable photographs; component datasheets follow identification |
| Power | Platform battery/adapter offerings | Actual battery/adapter models; verified regulator identities, rails and sequencing unavailable |
| Data paths | CPU memory/PCIe capabilities and laptop storage interfaces | Board-specific routing unavailable; educational conceptual diagrams must explicitly remain inference |
| Other assemblies | Family service procedures | Actual wireless, panel, battery and audio assembly identities |

No schematic, chip marking, voltage rail or physical placement is invented. Public documentation review can continue, but installed-unit certainty requires the owner evidence packet. Phase 1 remains open; Phase 2 and application coding have not begun.
