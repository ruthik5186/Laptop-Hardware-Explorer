# Phase 1 research checklist — Checkpoint 022

Target: **Lenovo E41-55 MTM 82FJ00A0IH**, current observed **16 GB RAM**. Phase 1 is **ready for owner review**. Updated 2026-12-25 (workspace UTC clock).

This checklist covers PROJECT_BRIEF.md §§4–6 and §10. “Complete baseline” means the stated narrow deliverable exists, not that an entire hardware domain or exact motherboard has been fully verified. No percentage is assigned because tasks differ substantially in scope.

## Completed baseline and consolidation

- [x] Corroborate exact unit MTM from recorded label evidence (D01); keep factory BOM separate.
- [x] Record current CPU, 16 GB memory total, HDD model, BIOS and adapter label (D02–D07).
- [x] Preserve platform-versus-installed distinctions and owner-report provenance.
- [x] Establish applicable Lenovo PSREF/HMM and AMD product-specification baselines (S01–S03).
- [x] Establish general Windows UEFI boot phases (S04/B01–B04).
- [x] Replace contradictory intake-facing inventory/register with current consolidated versions; retain old versions in history/.
- [x] Add a source register, current README and a single checkpoint pointer.
- [x] Add cited initial explanations of I²C, SPI, SMBus, USB device structure, ACPI tables, S3/S4 and a generic buck power stage (N01–N09).
- [x] Add bounded Linux ATA/PCI command, DMA and discovery examples (N10–N11), explicitly separate from the owner-reported Windows installation.
- [x] Draw bounded conceptual data, power-function and boot maps (C01–C03), without invented PCB details.

## Checkpoint 012 additions

- [x] Retrieve manufacturer-linked MQ04ABF100 product overview and manual; verify exact model columns and ratings (S14–S16/T01–T08).
- [x] Add DDR4 organization, burst, refresh and latency explanations using explicitly identified example-chip documentation (S17/M01–M06).
- [x] Add generic CPU execution/ISA lesson and AMD generation-applicability cautions (S18–S19/X01–X02); detailed Dali microarchitecture is still open.
- [x] Check conditional unit/latency/bandwidth calculations and label them as inference rather than measurements (Q01–Q02).

## Checkpoint 013 additions

- [x] Compare the [3250U with AMD Model 20h A1](RYZEN_3250U_ARCHITECTURE.md), check cache totals and document the revision test (X03–X04).
- [x] Trace an example instruction dependency and explain SMT, memory, graphics and effective clocks with source limits (X05–X07).
- [x] Explain PCIe link training, CMOS switching and thermal resistance (N12–N14).

## Checkpoint 014 additions

- [x] R2 general lesson on [cells, sense amplifiers, row timing and ranks](DDR4_FOUNDATIONS.md) with two example SO-DIMMs (M07–M09).
- [x] R3 general lesson on [HDD mechanics and SSD architecture](STORAGE_PATHS.md) with platform limits (T09–T10).
- [x] R4 SATA portion covering drive pins, commands, link framing and an AHCI DMA transfer (T11–T12, N15–N17).

## Checkpoint 015 additions

- [x] R4 trace [PCIe requests, completions and an NVMe read](PCIE_NVME_USB.md) through host queues, DMA and doorbells (N18–N20).
- [x] R5 explain USB enumeration, four transfer types and SMBus signaling and timeout rules (N21–N22, N27).
- [x] R6 explain [board regulation, source selection, battery charging and pack protection](BOARD_POWER_AND_CHARGING.md) with example circuits and a conditional power budget (N23–N26, Q03).

## Checkpoint 016 additions

- [x] R6 connect the thermal interface, heatsink, heat pipe and fan to the earlier thermal model (J01–J03).
- [x] R7 document [Wi-Fi, display, speakers, keyboard, touchpad and RTC battery](ASSEMBLIES.md) with per-part evidence limits (J04–J09).
- [x] Cross-check §4E coverage with the [battery and charging lesson](BOARD_POWER_AND_CHARGING.md). General coverage is complete. Device identification remains open.

## Checkpoint 017 additions

- [x] R8 document [eight diagnostic scenarios](HARDWARE_DIAGNOSTICS.md) and the limits of each observation.
- [x] R9 verify the [exact sales configuration](FACTORY_AND_CONFLICTS.md) in Lenovo S59, separate from current hardware and serial-specific parts.
- [x] R10 reconcile memory, OS, charging, USB-C direction, M.2 and factory assembly options. Keep unresolved details visible for review.

## Checkpoint 018 additions

- [x] Audit §4D and §4F against the [board and firmware evidence](MOTHERBOARD_AND_FIRMWARE.md), including firmware storage, EC events, connectors, POST and Windows handoff (H06–H10, B05–B06).
- [x] Consolidate §4A–F and diagnostic coverage in the [Phase 1 report](PHASE_1_REPORT.md). List unresolved questions, evidence needed and proposed limits.
- [x] Check the scope labels for all six conceptual diagrams in the CPU, DDR4, charging and power/data notes.

## Checkpoint 019 additions

- [x] Reassess CPU applicability using ten comparable reports (X08–X09). Keep S21 as a comparison only.
- [x] Prioritize D16 and D10 in the [read-only Windows check](DEVICE_CHECK.md). Results recorded in 020.

## Checkpoint 020 additions

- [x] Reconcile [Windows results U07](DEVICE_RESULTS.md) with the prior observations. D16 reports 17h/18h stepping 1. D10 reports two Samsung 8 GiB modules, rank field 1 each.
- [x] Record board, Wi-Fi, monitor and battery identifiers plus drive firmware and storage status. Keep blank capacities and unreported settings open.

## Checkpoint 021 additions

- [x] D10 reconcile [LaptopCheck U08](DEVICE_RESULTS.md#laptopcheck-follow-up-u08) with U07. Each channel reports 8 GiB at 2400 MT/s. Keep the legacy 64 GiB array value separate from Lenovo's 32 GB tested maximum.
- [x] D11 compare WMI and registry board strings and confirm BIOS and EC versions. Neither interface supplies the physical revision.
- [x] D12 recover battery capacities from powercfg and verify 87.52% retention, 12.48% estimated wear and 1,096 reported cycles.
- [x] D15 record S3, Hibernate and Fast Startup availability and the reported firmware and hypervisor restrictions.

## Checkpoint 022 additions

- [x] D10 verify dual-channel mode from [CPU-Z U09](CPU_Z_RESULTS.md). Two 64-bit channels operate at approximately 2400 MT/s with 17-17-17-39, tRC 56 and 1T.
- [x] D10 compare both Samsung 8 GB slot records against U08. Record the conflicting Max Speed field and blank profile tables.
- [x] D16 verify Dali B1, 17h/18h stepping 1, cache sizes and associativity using the CPU tab.
- [x] D11, D04 and D17 record chipset, BIOS, microcode and Radeon readings. Keep PCB revision, exact memory allocation and storage lanes open.

## Research status and remaining evidence

| ID | Work and current state | Next action | Measurable completion criterion |
|---|---|---|---|
| R1 | U09 corroborates Model 18h and reports B1 and cache layout. Cache totals cannot distinguish models | Seek a direct AMD SKU-to-revision mapping and Dali-specific execution documentation. Retain the conditional comparison if unavailable | Cited instruction-execution, cache-organization, memory-controller, integrated-graphics and power-management explanations; unsupported details explicitly listed |
| R2 | General DDR4 lesson complete | Keep physical socket mapping and SPD profile questions under D10 | Source-backed DDR4 teaching note; any bandwidth/latency calculation states assumptions and is not presented as a measured laptop result |
| R3 | Model ratings and general HDD/SSD comparison complete | Track diagnostics under R8 and mounting uncertainty under R10 | Model-specific values have exact model citations; generic platter/head/actuator and SSD explanations are labelled general; no substitution of MQ04AB variants or retail L200 |
| R4 | General SATA, PCIe and NVMe paths complete | Keep device-specific controller and routing questions separate | Explain storage request/data path, serial links, PCIe lanes/transactions and SATA versus PCIe/NVMe without invented board routing |
| R5 | General bus lessons complete | Preserve USB-C conflict under R10 and exact bus routing under D14 | Each teaching claim cited; protocol overview separated from exact laptop bus population and electrical values |
| R6 | General power, charging, protection and cooling lessons complete | Keep exact parts and rails under D11–D14 | Cited conceptual explanations for MOSFETs, capacitors, inductors, charging, heat transfer and cooling; no application-note IC treated as installed |
| R7 | All §4E assemblies covered at teaching level | Reconcile part identifiers under D11–D13 if evidence becomes available | Each brief §4E assembly has an explanation, evidence status and explicit installed-variant limitation |
| R8 | General diagnostics complete | Preserve symptom versus cause distinctions in the report | Distinguish symptoms from confirmed fault causes; no unsupported component diagnosis, live-board instructions or claimed repair outcome |
| R9 | Exact model sheet retrieved (S59) | Keep serial-specific FRUs and configuration history unknown | Either a verified exact-MTM record with citation, or a documented unavailable-BOM limitation submitted for owner acceptance |
| R10 | Source review complete. Acceptance pending | Retain 2280 mounting, accessory current and device history as unknown | Conflicts either resolved by evidence or remain visible as accepted limitations; no incompatible claim enters the teaching model |

The Toshiba model-documentation gap is resolved for the listed ratings. AMD S21 is a comparison only. DDR4 general operation can now be taught with an explicit example-chip boundary. The exact SKU is documented. Current component identifiers and owner review remain open.

## Installed-unit findings dependent on more evidence

| ID | Unknown | Minimum useful evidence | Completion criterion |
|---|---|---|---|
| D10 | Physical socket mapping, programmed profiles and reserved-memory attribution | Matching socket labels, full SPD records or resource map if needed | U09 resolves active mode, timings and module identities. Keep only the remaining fields open |
| D11 | Board FRU/PCB revision and IC identities | Existing readable board/label photos or suitable exact-board parts documentation | Match markings to applicable datasheets; U08 LNVNB161216 and No DPK do not identify the PCB revision |
| D12 | Battery and Wi-Fi FRUs beyond LNV-5B10 and Realtek 8822CE | Existing service records or part labels if needed | Keep FRUs distinct from the U08 battery capacity estimate and U07 adapter ID |
| D13 | Panel part behind CMN14D6, speakers and other parts beyond F05–F07 | Existing panel/parts reports, service records or photos where available | Separate family offerings from the actual installed variant |
| D14 | Physical rails, routing and power sequence | Reliable documentation applicable to the identified board; photos alone may be insufficient | Verify each connection/value or explicitly defer it; never fabricate a schematic |
| D15 | Firmware resource contents and observed sleep transitions | ACPI information or sleep diagnostics if needed | U08 establishes current availability only. Require separate evidence for actual transitions |
| D16 | CPU signature recorded, detailed internals open | U07 reports 23/24/1 decimal. U09 adds B1 and cache organization | Require Model 18h documentation for revision-specific claims |
| D17 | Detailed HDD condition, controller mode, negotiated speed, partitions and M.2 population | Existing drive health summary, storage controller and disk inventory reports | Distinguish observed operating data from model ratings and expansion options |

No need to resend identity, CPU, BIOS or charger evidence. No new disassembly or live measurements are requested. These are a dependency list, not a claim that the owner must provide every item before any further research can proceed.

## Proposed Phase 1 exit criteria — research reviewed, owner decision pending

- [x] Every research area in brief §4 has a cited explanation and/or a clearly justified unresolved-evidence disposition. Marking something unknown records a gap; it does not automatically complete that work.
- [x] All current device claims have provenance, classification, exact applicability and limits; no historical 8 GB assertion is used as current fact.
- [x] CPU, RAM, storage, motherboard, assemblies, power and data-flow coverage is consolidated into a reviewable research report.
- [x] All conceptual diagrams visibly distinguish general mechanisms from verified device details.
- [ ] Open conflicts and missing documentation are reviewed; the owner explicitly accepts any deferred detail or narrower fidelity before Phase 1 is declared complete.
- [ ] Owner review outcome is recorded in a checkpoint. No acceptance or implementation approval has yet been recorded.

## Phase boundary and remaining initial deliverables

The brief's §9 assigns technical architecture/component database to Phase 2, while §10 includes it in the initial deliverables. This checklist does not silently alter that scope. Track both, with architecture still pending:

| Initial deliverable (§10) | Current status |
|---|---|
| 1. Exact-MTM hardware research | S59 verifies the sales configuration. Serial-level parts list unavailable |
| 2. Evidence table with links | Current consolidated baseline exists; grows with research |
| 3. Confirmed/unconfirmed inventory | Current consolidated baseline exists; device gaps explicit |
| 4. Ryzen technical architecture | Product specs and Model 18h versus 20h evidence reviewed. Signature recorded. Pipeline details open |
| 5. Motherboard investigation | Board and firmware review complete at functional level. Exact-board gaps D11 and D14 remain |
| 6. Power/data-flow architecture | Conceptual diagrams, transfer examples, regulation and charging covered. Board implementation unverified |
| 7. Complete application architecture | Not yet drafted; Phase 2 design work |
| 8. Dependencies with reasons | Required stack exists in brief; rationale document not yet drafted |
| 9. Initial folder structure | Not yet drafted as an application design |
| 10. Measurable development roadmap | Phase 1 criteria now explicit; full development roadmap still pending |

Application module boundaries, TypeScript/evidence schema, 3D fidelity, performance budgets, dependency rationale and application folders remain design deliverables. Research consolidation is not permission to start application code.

## Review decision

Review the [report’s unresolved details](PHASE_1_REPORT.md#unresolved-hardware-details-and-review-decision). Record which limits are accepted and which need additional evidence. Research coverage does not establish a verified schematic or approval to begin application work. No owner decision has been recorded.
