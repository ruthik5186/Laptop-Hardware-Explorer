# Phase 1 evidence register

Checkpoint 010: LINK_VERIFICATION_010.md logs additional unsuccessful candidate routes. No new manufacturer hardware claims verified. Existing evidence categories remain unchanged.

Checkpoint 009: ARCHIVED_SOURCE_SEARCH.md records legacy AMD paths, empty Toshiba site-search results and an unavailable independent archive index. No new architecture or HDD claims verified; existing uncertainties remain.

Checkpoint 008: OFFICIAL_CATALOG_SEARCH.md records official AMD catalog searches and Toshiba navigation checks. No usable new manuals/datasheets were found; no new hardware claims verified. Empty search results are not evidence of document nonexistence.

Checkpoint 007: CPU_STORAGE_RESEARCH_STATUS.md consolidates existing S03 CPU capabilities and records failed official manual/datasheet retrievals. No new CPU microarchitecture or Toshiba specifications are promoted to verified status. D05 establishes the installed drive model only.

Checkpoint 006 superseding evidence: DEVICE_EVIDENCE_AND_BOOT.md records D01–D09 (owner screenshots/photos and report) and B01–B04 (official Microsoft PC boot documentation). Exact MTM is now photograph-corroborated; current RAM is 16 GB, superseding the brief's 8 GB assumption. Factory BOM, module identities and board wiring remain unresolved. Earlier intake rows below are historical and must not override these observations.

Checkpoint 005 additions: RECONCILIATION_AND_GAPS.md records exact-MTM lookup limitations and R01–R03 source conflicts/unknowns; OWNER_EVIDENCE_REQUEST.md specifies targeted device evidence. USB-C charging text in S02 p22 conflicts with S01 data-only specification and must not be used to assert charging support.

Latest verified additions: see MANUAL_AND_AMD.md for S02 (official 82FJ maintenance manual), S03 (AMD 3250U specifications), and claims H01–H05/A01–A06. See VERIFIED_PLATFORM_FINDINGS.md for S01/P01–P13. The original intake rows below retain their historical provenance; CPU specifications and platform service assemblies now have verified evidence, while exact installed hardware remains unconfirmed.

Target: Lenovo E41-55, machine type 82FJ, MTM 82FJ00A0IH (India).
Recorded: 2026-12-23 (workspace UTC clock).
Status: initial register retained below; network access restored in the follow-up session. See VERIFIED_PLATFORM_FINDINGS.md for verified claims P01–P13 and source S01. The older access log records historical failures, not the current network state.

No claim below is independently manufacturer verified. User reports are retained as provenance, not promoted to an evidence category such as Exact SKU documented. Within the brief's classification scheme they remain Unknown / needs investigation until supported by suitable evidence.

| ID | Claim / investigation | Evidence category | Current evidence and exact-SKU applicability | Source / section | Limitation | Next verification |
|---|---|---|---|---|---|---|
| E01 | Lenovo E41-55; 82FJ; 82FJ00A0IH; India | Unknown / needs investigation | User-supplied exact target | PROJECT_BRIEF.md §1 | No independently retrieved SKU record | Obtain exact-MTM PSREF entry and redacted model-label confirmation |
| E02 | Installed AMD Ryzen 3 3250U | Unknown / needs investigation | User-supplied installed CPU | PROJECT_BRIEF.md §1 | No device report or manufacturer SKU verification | Match system CPU report to Lenovo SKU record; consult AMD specifications |
| E03 | Installed 8 GB DDR4 | Unknown / needs investigation | User-supplied total/type | PROJECT_BRIEF.md §1 | Module count, capacity per module, rank, speed and channel mode unknown | Obtain memory/SPD report; verify platform slot arrangement |
| E04 | Installed 2.5-inch SATA HDD | Unknown / needs investigation | User-supplied drive/interface | PROJECT_BRIEF.md §1 | Model, capacity, rotational speed and physical dimensions unverified | Obtain drive model and manufacturer datasheet |
| E05 | CPU cores/threads, architecture, caches, graphics, memory controller and PCIe | Unknown / needs investigation | Research requested; no numerical specifications asserted | PROJECT_BRIEF.md §4A | AMD documentation not retrieved | Retrieve official Ryzen 3 3250U specifications and applicable architecture documentation |
| E06 | RAM slots, maximum capacity and supported memory speeds | Unknown / needs investigation | Platform investigation pending | PROJECT_BRIEF.md §4B | Installed configuration cannot be inferred from platform compatibility | Compare PSREF/HMM with actual module information |
| E07 | M.2 NVMe support and simultaneous HDD/SSD installation | Unknown / needs investigation | Compatibility question only | PROJECT_BRIEF.md §4C | No compatibility or connector claim established | Check exact applicable PSREF/HMM and board evidence |
| E08 | Motherboard revision, FRU and physical layout | Unknown / needs investigation | No board images or identifiers supplied | CHECKPOINT.md, Target device | Generic board pictures cannot establish exact board identity | Obtain board identifier and existing clear photographs; match Lenovo parts documentation |
| E09 | Power ICs, MOSFETs, capacitors, inductors, BIOS flash and embedded controller | Unknown / needs investigation | Required investigation only | PROJECT_BRIEF.md §4D | No chip markings or circuit evidence | Identify visible markings, then use manufacturer datasheets |
| E10 | Voltage rails, electrical connections and startup sequence | Unknown / needs investigation | No verified device wiring | PROJECT_BRIEF.md §4F | Conceptual architecture is not a verified circuit | Seek applicable documentation; explicitly label later educational inferences |
| E11 | Battery, charging circuit, cooling, display, Wi-Fi, speakers, keyboard, touchpad and CMOS battery | Unknown / needs investigation | Assemblies to investigate; specific implementations unconfirmed | PROJECT_BRIEF.md §4E | Presence of separately listed subassemblies and part numbers not established | Use applicable HMM, parts data, system reports and photographs |

## Source access log

| Source lead | URL | Attempt/result | Revision/pages/applicability |
|---|---|---|---|
| Exact-MTM PSREF lookup candidate | https://psref.lenovo.com/Detail/Lenovo/Lenovo_E41_55?M=82FJ00A0IH | 2026-12-23: proxy CONNECT 403; repeated with escalated execution, same result | Candidate URL only; page existence and contents not verified; no retrieval date claimed |
| Lenovo maintenance manual discovery | https://support.lenovo.com/ | Pending access; network grant refused | No manual title, revision or page verified |
| Lenovo document download host | https://download.lenovo.com/ | Pending access; network grant refused | No PDF retrieved |
| AMD processor documentation discovery | https://www.amd.com/ | Pending access; network grant refused | No product page retrieved |

These URLs are research leads, not citations substantiating hardware claims. The environment permits package-manager domains but its published policy refused adding the four manufacturer hosts. No claim of absent or unavailable exact-SKU documentation can be made from this access failure.

## Evidence rules for continuation

Use Manufacturer verified, Exact SKU documented, Platform-level specification, Photograph verified, Engineering inference, or Unknown / needs investigation. Record claim-level URL, document revision/page or section, actual retrieval date, exact-SKU applicability and limitations. A platform specification does not prove an installed component; a factory SKU does not prove a machine has never been upgraded.
