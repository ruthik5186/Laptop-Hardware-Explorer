# Phase 1 research checklist — Checkpoint 011

Target: **Lenovo E41-55 MTM 82FJ00A0IH**, current observed **16 GB RAM**. Phase 1 remains **in progress**. Updated 2026-12-23 (workspace UTC clock).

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

## Remaining research that does not require more owner input

| ID | Work and current state | Next action | Measurable completion criterion |
|---|---|---|---|
| R1 | CPU product specs complete; microarchitecture partial | Locate applicable AMD documentation through published listings/links; establish relevance to 3250U/Dali before importing family details | Cited instruction-execution, cache-organization, memory-controller, integrated-graphics and power-management explanations; unsupported details explicitly listed |
| R2 | DDR4 capacity/rate/channel capabilities known; internal operation missing | Retrieve accessible manufacturer/JEDEC technical material on DRAM, ranks, banks, refresh, timings and channels | Source-backed DDR4 teaching note; any bandwidth/latency calculation states assumptions and is not presented as a measured laptop result |
| R3 | HDD model known; ratings/mechanics missing | Find explicit MQ04ABF100 manufacturer coverage; separately research generic HDD mechanics and SSD/NVMe distinctions | Model-specific values have exact model citations; generic platter/head/actuator and SSD explanations are labelled general; no substitution of MQ04AB variants or retail L200 |
| R4 | SATA/PCIe compatibility and illustrative Linux software layers; wire-level details missing | Obtain accessible protocol-owner or manufacturer architecture sources | Explain storage request/data path, serial links, PCIe lanes/transactions and SATA versus PCIe/NVMe without invented board routing |
| R5 | I²C/SPI/SMBus/USB initial notes added | Extend USB host/transfer model and source SMBus electrical/timing distinctions if needed for planned lessons | Each teaching claim cited; protocol overview separated from exact laptop bus population and electrical values |
| R6 | Generic regulator lesson and power/boot maps added | Research charging/protection, semiconductor/passive fundamentals and thermal principles from appropriate sources | Cited conceptual explanations for MOSFETs, capacitors, inductors, charging, heat transfer and cooling; no application-note IC treated as installed |
| R7 | Assemblies identified at family level; most internals unexplained | Expand service-manual-based assembly descriptions and generic display/WLAN/audio/input-device principles | Each brief §4E assembly has an explanation, evidence status and explicit installed-variant limitation |
| R8 | Diagnostics/failure mechanisms not developed | Develop evidence-backed conceptual failure/diagnostic lessons consistent with documented hardware | Distinguish symptoms from confirmed fault causes; no unsupported component diagnosis, live-board instructions or claimed repair outcome |
| R9 | Exact factory configuration unresolved | Seek public exact-MTM manufacturer record or relevant parts catalog | Either a verified exact-MTM record with citation, or a documented unavailable-BOM limitation submitted for owner acceptance |
| R10 | Source inconsistencies unresolved | Retain USB-C and M.2 conflicts; pursue exact applicability when a suitable official source is available | Conflicts either resolved by evidence or remain visible as accepted limitations; no incompatible claim enters the teaching model |

These tasks are not all blocked by the missing AMD/Toshiba documents. Independent protocol, thermal, semiconductor and assembly research can continue. Checkpoint 011 completed the initial protocol/power baseline, not the entire remaining research program.

## Installed-unit findings dependent on more evidence

| ID | Unknown | Minimum useful evidence | Completion criterion |
|---|---|---|---|
| D10 | Per-module memory configuration, ranks/timings, channel mode | Existing CPU-Z Memory/SPD pages for populated slots or equivalent report; targeted Win32_PhysicalMemory output can establish some module fields but normally not active channel mode | Report each established field with provenance; leave unsupported ranks/timings/channel mode unknown |
| D11 | Board FRU/PCB revision and IC identities | Existing readable board/label photos or suitable exact-board parts documentation | Match markings to applicable datasheets; SMBIOS LNVNB161216 alone is insufficient |
| D12 | Battery and wireless-card models | Existing label photo and physical network-adapter name | Identify current parts with evidence, then source their specifications |
| D13 | Panel, speakers and other variant assemblies | Existing panel/parts reports, service records or photos where available | Separate family offerings from the actual installed variant |
| D14 | Physical rails, routing and power sequence | Reliable documentation applicable to the identified board; photos alone may be insufficient | Verify each connection/value or explicitly defer it; never fabricate a schematic |
| D15 | Actual supported sleep modes and firmware resource contents | Optional existing OS reports if later needed | Verify support separately from generic ACPI state definitions; not required to write general lessons |

No need to resend identity, CPU, BIOS or charger evidence. No new disassembly or live measurements are requested. These are a dependency list, not a claim that the owner must provide every item before any further research can proceed.

## Proposed Phase 1 exit criteria — not yet approved or met

- [ ] Every research area in brief §4 has a cited explanation and/or a clearly justified unresolved-evidence disposition. Marking something unknown records a gap; it does not automatically complete that work.
- [ ] All current device claims have provenance, classification, exact applicability and limits; no historical 8 GB assertion is used as current fact.
- [ ] CPU, RAM, storage, motherboard, assemblies, power and data-flow coverage is consolidated into a reviewable research report.
- [ ] All conceptual diagrams visibly distinguish general mechanisms from verified device details.
- [ ] Open conflicts and missing documentation are reviewed; the owner explicitly accepts any deferred detail or narrower fidelity before Phase 1 is declared complete.
- [ ] Owner review outcome is recorded in a checkpoint. No acceptance or implementation approval has yet been recorded.

## Phase boundary and remaining initial deliverables

The brief's §9 assigns technical architecture/component database to Phase 2, while §10 includes it in the initial deliverables. This checklist does not silently alter that scope. Track both, with architecture still pending:

| Initial deliverable (§10) | Current status |
|---|---|
| 1. Exact-MTM hardware research | Partial: identity corroborated, exact factory BOM missing |
| 2. Evidence table with links | Current consolidated baseline exists; grows with research |
| 3. Confirmed/unconfirmed inventory | Current consolidated baseline exists; device gaps explicit |
| 4. Ryzen technical architecture | Product specs and limited conceptual map; detailed research open |
| 5. Motherboard investigation | Family service baseline and historical photo observations; exact-board gaps open |
| 6. Power/data-flow architecture | Initial conceptual diagrams and generic regulator/protocol lessons; board implementation unverified |
| 7. Complete application architecture | Not yet drafted; Phase 2 design work |
| 8. Dependencies with reasons | Required stack exists in brief; rationale document not yet drafted |
| 9. Initial folder structure | Not yet drafted as an application design |
| 10. Measurable development roadmap | Phase 1 criteria now explicit; full development roadmap still pending |

Application module boundaries, TypeScript/evidence schema, 3D fidelity, performance budgets, dependency rationale and application folders remain design deliverables. Research consolidation is not permission to start application code.

## Recommended next independent work

Continue R2/R3/R4 with accessible technical sources while pursuing R1 through verified manufacturer links. Then expand R6–R8 and prepare the consolidated review report. Device-dependent unknowns stay visible; do not repeatedly replace substantive research with failed URL guesses.
