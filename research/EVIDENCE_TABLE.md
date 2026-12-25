# Current Phase 1 evidence register — Checkpoint 022

Updated 2026-12-25 (workspace UTC clock). Target: Lenovo E41-55 **82FJ00A0IH**, observed **16 GB RAM**. Phase 1 closed with the documented limitations accepted at [023](../checkpoints/CHECKPOINT_023.md).

This register replaces the historical intake as the current index. [Checkpoint 010 register](history/EVIDENCE_TABLE_010.md) preserves earlier claims and access logs. Claim IDs are retained; D-series observations supersede the intake's 8 GB/unidentified-device statements. Source definitions are in [SOURCE_REGISTER.md](SOURCE_REGISTER.md).

## Classification rules

Use Manufacturer verified, Exact SKU documented, Platform-level specification, Photograph verified, Engineering inference, or Unknown / needs investigation. Source authority and device applicability are separate: a protocol document verifies a general fact without verifying its use on this motherboard. Linux documentation is labelled **Platform-level specification (general software/protocol documentation)**, not manufacturer verification. Owner reports remain explicitly identified as provenance under Unknown / needs investigation until corroborated. S59 establishes F01–F09 as Exact SKU documented. Serial-specific part numbers remain unknown.

## Current device evidence

| IDs | Current claim | Category | Source/location | Limits |
|---|---|---|---|---|
| D01 | Full MTM 82FJ00A0IH on device label | Photograph verified | U05, DEVICE_EVIDENCE_AND_BOOT.md | S59 matches MTM, no serial-level parts list |
| D02 | Ryzen 3 3250U, 2 cores/4 logical processors | Photograph verified | U02, same file | Screenshot-reported identification |
| D03–D04 | 16 GB RAM; 2/2 slots, SODIMM, displayed 2400 MHz; 13.9 GB usable/2.1 GB reserved | Photograph verified | U01/U02, same file | U09 confirms dual-channel. Reservation cause open |
| D05 | TOSHIBA MQ04ABF100 drive model | Photograph verified | U03, same file | Model ratings now manufacturer verified by S14–S16/T01–T08; actual condition unmeasured |
| D06 | UEFI; FECN18WW V1.03; EC 1.18; LNVNB161216 baseboard identifier | Photograph verified | U02, same file | Not physical chip or PCB/FRU identification |
| D07 | ADLX45NCC3A, 45 W, 20 V/2.25 A adapter label | Photograph verified | U04, same file | Not measured power |
| D08 | Cooling, RAM sockets, coin cell, battery, radio/antenna leads and drive bay visible | Photograph verified | U06, same file | Historical service photo; not current module-count proof |
| D09 | Windows 10, no replacements reported | Unknown / needs investigation; owner-report provenance | Owner statement, same file | No independent OS/history verification |

U01–U06 originals were inspected in the earlier session only; checkpoint 011 carries forward recorded observations, not a new image inspection.

## Existing manufacturer and boot research

| IDs | Verified scope | Category | Source/location | Limits |
|---|---|---|---|---|
| P01–P02 | Processor offering and AMD SoC platform | Platform-level specification | S01 pp2–3; VERIFIED_PLATFORM_FINDINGS.md | Device identity comes from D02 |
| P03 | Two DDR4-2400 SO-DIMM slots; dual-channel capable; up to 32 GB tested | Platform-level specification | S01 p3 | U09 confirms active mode |
| P04–P06 | SATA HDD plus M.2 2242 PCIe SSD support and offered capacities | Platform-level specification | S01 p3 | Offerings are not installed parts or universal maxima |
| P07–P11 | Audio, battery, adapters, display and network offerings | Platform-level specification | S01 pp3–5 | Actual variants mostly unidentified; adapter now D07 |
| P12–P13 | Ports, data-only USB-C, internal + HDMI displays, stated HDMI 1080p60 limit | Platform-level specification | S01 pp2,5 | USB-C charging/video must not be added |
| H01 | Maintenance manual covers machine type 82FJ | Manufacturer verified | S02 p23; MANUAL_AND_AMD.md | Not exact-SKU BOM |
| H02–H05 | Service assemblies and selected-model storage procedures | Platform-level specification | S02 pp36–41,43–48 | Service illustration is not owner's board photo or schematic |
| A01–A02 | Dali, cores/threads, clocks and cache totals | Manufacturer verified | S03 Specifications; MANUAL_AND_AMD.md | Cache internals/pipeline not established |
| A03–A04 | TDP/cTDP, process, FP5 and Tjmax | Manufacturer verified | S03 Specifications | Not measured power or Lenovo firmware setting |
| A05–A06 | DDR4-2400/two channels, PCIe 3.0, Radeon graphics/count/frequency | Manufacturer verified | S03 Connectivity / Graphics Capabilities | No channel-mode, lane-routing or shader-count inference |
| B01–B04 | PC PreBoot, boot manager, OS loader, kernel and boot-start driver sequence | Manufacturer verified (OS documentation) | S04; DEVICE_EVIDENCE_AND_BOOT.md | General Windows PC behavior; no captured device trace |

## New independent research

Explanations and applicability limits: [PROTOCOL_AND_POWER_FOUNDATIONS.md](PROTOCOL_AND_POWER_FOUNDATIONS.md).

| ID | Claim | Category | Source/location | Exact-device limitation |
|---|---|---|---|---|
| N01 | I²C uses SDA/SCL; bidirectional modes use pull-ups/current sources and open-drain/open-collector signaling; documented SCL exception applies | Manufacturer verified (general protocol) | S05 §3.1.1 p8 | Board voltage, pull-ups, devices and speed unknown |
| N02 | I²C has START/STOP, 8-bit bytes, ACK/NACK on ninth clock and address/RW phase | Manufacturer verified (general protocol) | S05 §§3.1.4–3.1.6 pp9–10; §3.1.10 p13 | No addresses or bus captures collected |
| N03 | SPI supports clock, separate data lines and chip select; CPOL/CPHA define four modes | Platform-level specification (general protocol documentation) | S06 “What is SPI?” / clock modes | BIOS-flash bus, chip, voltage and mode unknown |
| N04 | SMBus provides byte/word/block operations; supported transactions depend on adapter capability | Platform-level specification (general protocol documentation) | S07 introduction, Read Byte/Read Word/block operations | Not proof of battery/SPD wiring; shared wires alone do not prove electrical compatibility |
| N05 | USB devices expose configurations/interfaces/endpoints; default endpoint supports control transfers | Manufacturer verified (OS documentation) | S08 introduction / “Single interface device” | No actual descriptor inventory or internal topology |
| N06 | ACPI tables describe platform information to the OS; RSDP leads to RSDT/XSDT and description tables | Manufacturer verified (OS documentation) | S09 introduction, RSDP/RSDT | No laptop table dump; no ARM-specific implementation imported |
| N07 | S3 retains system memory; S4 saves OS context in a hibernate file; available states depend on platform | Manufacturer verified (OS documentation) | S10 introduction and S3/S4 | U08 records current availability under D15 |
| N08 | Example buck stage contains switch, inductor, diode or synchronous switch, input/output capacitors | Manufacturer verified (general engineering) | S11 §1/Fig1-1 p2 | Not an identified laptop regulator/charging circuit |
| N09 | Input capacitance supports switching input demand; output capacitance/ESR affect ripple/transient response | Manufacturer verified (general engineering) | S11 §§6–7 p5 | Board values, parts and compensation unknown |
| N10 | libATA supports ATA host controllers/devices; high-level preparation follows DMA mapping and command issue activates the prepared command | Platform-level specification (Linux software example) | S12 Introduction / High-level taskfile hooks | Not Windows code, exact SATA controller identity or a captured HDD transaction |
| N11 | Linux PCI discovery notifies a matching driver; initialization includes resources, DMA setup and interrupt handling | Platform-level specification (Linux software example) | S13 §1.1 | Not exact installed devices, PCIe lane allocation or physical protocol verification |
| C01–C03 | Conceptual CPU/memory/storage, power-function and boot diagrams | Engineering inference | POWER_AND_DATA_FLOW.md; S01–S04/S09–S11 and D01–D09 | Functional teaching maps; no physical routes, rails or timing asserted |

## Unresolved evidence, not claims

Serial-specific build list; physical RAM socket mapping and SPD profiles; HDD internal construction/actual condition; CPU pipeline and cache policy; board FRU/revision, IC identities and rails; actual battery, WLAN, panel and audio variants; active SATA mode and PCIe configuration; physical bus topology. See [PHASE_1_CHECKLIST.md](PHASE_1_CHECKLIST.md).

See [R01–R03 decisions](FACTORY_AND_CONFLICTS.md) for USB-C power direction, M.2 mounting and published versus observed RAM.


## Checkpoint 012 findings

The HDD ratings supersede older missing-datasheet statements. The DDR4 example parts are not installed-component evidence. Sources and page-level detail are in SOURCE_REGISTER.md and the linked topic notes.

| ID | Claim | Category | Source/location | Limit |
|---|---|---|---|---|
| T01–T04 | MQ04ABF100: 1 TB, SATA up to 6 Gbit/s, 5400 rpm, 5.56 ms average latency, 128 MiB, 512 B host / 4096 B disk blocks | Manufacturer verified | S15 p1 and footnotes; S16 pp1–2; TOSHIBA_MQ04ABF100.md | Published model ratings, not actual negotiated speed, throughput or free space |
| T05 | Drive-managed SMR, NCQ and SMART listed | Manufacturer verified | S14 Key Features; S15 p1 | No firmware policy, feature enablement or health inferred |
| T06 | MQ04ABF100: 7 mm height, 69.85 mm width, 100 mm length, 92 g maximum | Manufacturer verified | S15 p2; S16 p5 | Not the 9.5 mm MQ04ABD200; dimensions not a full tolerance drawing |
| T07–T08 | Drive supply/power, acoustics and temperature ratings | Manufacturer verified | S15 pp1–2/footnotes; topic note | Specified conditions; no board rail tracing or unit measurements |
| M01–M02 | Example DDR4 x8/x16 bank organization; 8n prefetch, two transfers/clock, burst operation | Manufacturer verified (example chip) | S17 pp1–2,18,30; DDR4_FOUNDATIONS.md | Not installed chips, ranks or channels |
| M03–M04 | Example ACTIVATE/PRECHARGE/REFRESH behavior and timing roles | Manufacturer verified (example chip) | S17 pp30,131–133 and p1 | Not captured laptop commands or actual refresh policy |
| M05–M06 | CAS/read latency distinction; example timing bin and voltage ratings | Manufacturer verified (example chip) | S17 pp1–2,40 | Not actual SPD/selected settings or measured board voltages |
| X01 | AMD distinguishes Zen generations and qualifies boost behavior | Manufacturer verified (general context) | S18 Evolution/Zen/Zen2 and GD-150 | Desktop Ryzen 3000 statements do not establish mobile 3250U internals |
| X02 | Generic execution/control/datapath/ISA teaching model | Engineering inference grounded in educational documentation | S19 §§14.2.2–14.3; CPU_ARCHITECTURE_BASELINE.md | Not verified Zen pipeline stages, instruction encodings or throughput |
| Q01 | 1 TB ≈931.32 GiB; half-rotation at 5400 rpm ≈5.56 ms | Engineering inference (arithmetic) | TOSHIBA_MQ04ABF100.md, inputs S15 | Not free space or complete access latency |
| Q02 | DDR clock/transfer distinction, 13.75 ns CL example and conditional 19.2/38.4 GB/s bandwidth arithmetic | Engineering inference (explicit assumptions) | DDR4_FOUNDATIONS.md, S17/S03 | Not measured memory latency or bandwidth; channel width/population assumptions stated |

## Checkpoint 013 findings

| ID | Claim | Classification | Evidence | Limit |
|---|---|---|---|---|
| X03 | Historical Dali to Model 20h inference, revised by X08 | Engineering inference | S03, S22 and S21 CPUID 1h | Comparison only, see X08–X09 |
| X04 | Two SMT cores with split 64/32 KB L1, 512 KB L2 per core and shared 4 MB L3 | Manufacturer verified for Model 20h A1 | S21 pp. 32–33, §2.1.8 | Agreement with A02 totals does not verify revision |
| X05 | Decode, translation, scheduling and retirement example | Engineering inference | S20 §§2.3–2.12, 2.14 | Diagram covers Models 00h–0Fh |
| X06 | Fabric connects CPU, graphics and DRAM. Two DDR4 channels supported | Manufacturer verified for Model 20h A1 | S21 p. 33, ch. 7 | Contention is a possibility. U09 confirms both channels active |
| X07 | Effective active frequency can differ from requested performance state | Manufacturer verified for Model 20h A1 | S21 §2.1.4 | No clock trace |
| N12 | Receiver detection, polling, link width configuration and L0 | Manufacturer documentation | S23 §§3–5 | Generic PCIe example |
| N13 | Complementary transistor paths invert a bit | Educational reference | S25 inverter | Ideal model |
| N14 | Thermal resistance depends on the test environment | Manufacturer documentation | S24 §1 | Numerical illustration is hypothetical |

See [Ryzen architecture](RYZEN_3250U_ARCHITECTURE.md) and [protocol and power foundations](PROTOCOL_AND_POWER_FOUNDATIONS.md).

## Checkpoint 014 findings

| ID | Claim | Classification | Source | Limit |
|---|---|---|---|---|
| M07 | Charge sharing, sensing, restoration and row hit versus conflict | Engineering inference from published model | S26 §2, S17 pp. 30, 131–133 | Conventional DRAM model |
| M08 | Rank selection and common data path | General technical documentation | S27 chip-select definitions | Installed ranks unknown |
| M09 | 1Rx8 and 2Rx8 examples both provide 64 bits per transfer | Manufacturer verified for example parts | S28–S29 p. 1 | 64-byte BL8 payload derived with S17. No module match |
| T09 | Positioning, rotation and transfer explain different access costs | Engineering inference | S30 §§37.1–4, S14–S15 | No exact head count or seek measurement |
| T10 | NAND page mapping, erasure and reclamation, SATA and NVMe comparison | General technical explanation | S31–S32, S01 p. 3 | No SSD installation inferred |
| T11 | Device receives on S2/S3, transmits on S5/S6, uses 5 V only | Manufacturer verified | S16 pp. 9–10 | Drive connector only |
| T12 | DMA EXT and queued read/write command support | Manufacturer verified | S16 pp. 1, 11–12 | Active queueing unknown |
| N15 | AHCI commands, DMA buffers, data and completion | Specification example | S33 §§4.2, 5.5–5.6 | Controller mode unknown |
| N16 | Register FIS type, opcode, address and count fields | Software example | S34 lines 151–181 | Illustrative 4 KiB request |
| N17 | Ready exchange, frame delimiters and CRC response | Implementation example | S35 lines 586–750 | No captured traffic |

See [DDR4](DDR4_FOUNDATIONS.md) and [storage paths](STORAGE_PATHS.md).

## Checkpoint 015 findings

| ID | Claim | Classification | Source | Limit |
|---|---|---|---|---|
| N18 | Posted memory writes, tagged reads and split completions | Engineering tutorial | S36 parts 1–2 | Generic PCIe transactions |
| N19 | Host queue pair, 64-byte commands, 16-byte results, phase and doorbells | Implementation examples | S37, S38 | Driver and queue setup unknown |
| N20 | A storage read can deliver data via PCIe Memory Writes | Engineering inference | S36–S38 | Hypothetical NVMe SSD, separate from D05 |
| N21 | USB host tree, endpoint zero and enumeration requests | Technical documentation | S08, S39–S41 | Actual topology unknown |
| N22 | Four USB transfer types and polling | Engineering tutorial | S42 | USB 2.0 example only |
| N23 | Adapter selection, charge reduction and optional battery assistance | Manufacturer example | S43 §§7.1–7.4 | No installed controller match |
| N24 | Inductor ripple, input and output capacitors, switching and feedback | Engineering inference | S11 §§1–3, 5–7 and S43 §7.3.6 | No component values or rail assignment |
| N25 | Charge stages and controller-specific termination | Manufacturer examples | S43 §7.4.1, S44 §5 and fig. 14 | Exact charging policy unknown |
| N26 | Pack gauging and protective functions | Manufacturer example | S45 pp. 1, 3 | Pack identity unknown |
| N27 | Open-drain signaling and 25–35 ms clock-low timeout window | Specification | S46 fig. 3, §4.2.2 and table 2 | SMBus 3.2 only |
| Q03 | 45 W input less example loads and losses leaves 12 W or 2 W | Engineering inference | D07 and N23 | Only the adapter rating is observed |

See [PCIe, NVMe and USB](PCIE_NVME_USB.md) and [board power and charging](BOARD_POWER_AND_CHARGING.md).

## Checkpoint 016 findings

[J01–J09](ASSEMBLIES.md) combine general teaching examples with the specific evidence below. D08 refers to a historical photo transcription. The general sources do not identify installed parts.

| ID | Assembly and scope | Evidence | Unresolved |
|---|---|---|---|
| J01 | Lenovo describes silicone grease filling contact gaps | S02 p. 29, S47 | Material in use and condition |
| J02 | Observed heatsink and pipe, generic two-phase cycle | D08, S02 pp. 39–40, S48 | Fluid, wick and thermal performance |
| J03 | Observed fan, documented connector, example speed feedback | D08, S02 p. 40, S24, S49 | Pinout, speed and control policy |
| J04 | Observed WLAN assembly, main/auxiliary connections and platform radio options | D08, S01 p. 5, S02 pp. 43, 52, S50–S51 | Card identity and active streams |
| J05 | HD/FHD TN options, LCD cable, pixel operation | S01 p. 4, S02 pp. 48, 50–52, S52 | Installed panel and link |
| J06 | Single or stereo options, example conversion and speaker motion | S01 p. 3, S02 pp. 43–44, S53–S54 | Count, amplifier and driver construction |
| J07 | Six-row unlit keyboard, separate cable, example matrix | S01 p. 4, S02 pp. 48–49, S55 | Electrical matrix and controller |
| J08 | Two-button multi-touch pad, example sensing and contact reporting | S01 p. 4, S02 pp. 48–49, S56–S57 | Sensor, interface and certification |
| J09 | Observed coin cell, CMOS/RTC naming and backup role | D08, S02 pp. 40–41, S58 | Cell specification and condition |

## Checkpoint 017 findings

| IDs | Claim | Classification | Evidence | Limit |
|---|---|---|---|---|
| F01–F04 | Ryzen 3 3250U, 1 × 8 GB DDR4-2400, 1 TB 5400 rpm HDD, FreeDOS | Exact SKU documented | S59 pp. 1–2 | D03 shows 16 GB. D09 reports Windows 10. Change history unknown |
| F05–F07 | HD TN panel, 2×2 11ac, stereo speakers, mono mic, HD camera and Indian English keyboard | Exact SKU documented | S59 p. 2 | No current component ID inferred |
| F08–F09 | 45 Wh, 45 W round tip, case and security options | Exact SKU documented | S59 p. 2 | D07 independently corroborates adapter wattage |
| R01 | Dedicated laptop power input. Shared guide describes accessory power output | Platform-level specification | S01 pp. 4–5, S02 pp. 22, 27, S60 p. 3, F08 | No laptop USB-C charging or video claim |
| R02 | 2242 listed. 2280 procedures limited to selected models | Platform-level specification | S01 p. 3, S02 pp. 38–39 | Exact mounting unresolved |
| R03 | Sales memory, observed total and later platform test ceiling differ in scope | Engineering inference | F02, D03, S01 p. 3, S60 p. 5 | U09 resolves active channels. History unknown |
| K01–K04 | Startup, restart, memory and storage fault isolation | Engineering inference | S02, S04, S60–S64 | No incident, scan or event observed |
| K05–K08 | Cooling, charging, Wi-Fi and clock comparisons | Engineering inference | J01–J04, J09, N23–N26, S58, S60, S65–S66 | No part diagnosis or repair claim |

[Configuration decisions](FACTORY_AND_CONFLICTS.md) · [Diagnostic reasoning](HARDWARE_DIAGNOSTICS.md)

## Checkpoint 018 findings

| IDs | Finding | Classification | Sources | Limit |
|---|---|---|---|---|
| H06 | Baseboard Product maps to SMBIOS Type 2 | Manufacturer verified | D06, S67 Product | LNVNB161216 alone cannot establish PCB revision or FRU |
| H07 | Board cable and connector groups | Platform-level specification | S02 pp. 27, 40, 43–44, 47–48, S59 p. 2 | Selected options vary. No fingerprint reader listed for this SKU |
| H08 | Firmware images can reside in flash. Example chip has 256-byte pages and 4 KiB erase sectors | Engineering inference from documented example | S06, S68–S69 | No Lenovo chip, capacity, interface or layout assignment |
| H09 | Possible EC responsibilities and shared firmware storage | Engineering inference | S70–S71 | D06 reports a version only |
| H10 | EC notification, query and method dispatch | Engineering inference | S72 | Linux example only |
| B05 | Lenovo documents startup self-test, initialization and boot priority | Platform-level specification | S60 p. 17 | No POST code list or observed trace |
| B06 | UEFI boot services, loader and runtime boundary | Manufacturer verified | S04, S73 | Windows reference path. Actual configuration unknown |

[Motherboard and firmware review](MOTHERBOARD_AND_FIRMWARE.md) · [Consolidated report](PHASE_1_REPORT.md)

## Checkpoint 019 correction

| ID | Claim | Classification | Evidence | Limit |
|---|---|---|---|---|
| X08 | Ten matching 82FJ submissions report Family 23 Model 24 Stepping 1 in decimal, equivalent to 17h/18h stepping 1 | Engineering inference from external system reports | S74, S22, S75 | Repeated runs possible. Supersedes X03 as an applicability inference for this laptop. D16 subsequently corroborated by U07 |
| X09 | Reported cache split is consistent with S03 totals and can occur with a different model identifier from S21 | Engineering inference | S74–S75, A02, X04 | Cache arithmetic cannot select a processor reference or prove associativity |

The [Windows check](DEVICE_CHECK.md) is a collection method only. The separate U07 record below preserves the original D01–D09 observations.

## Checkpoint 020 — [owner-supplied Windows text U07](DEVICE_RESULTS.md)

These are owner-provided software observations. Interpretations are engineering inferences. Fields not established by the output remain unknown.

| Item | Reported | Interpretation and limit |
|---|---|---|
| D16 | CPU 23/24/1 decimal | 17h/18h stepping 1. Excludes S21 as a revision match |
| D10 | Two 8 GiB Samsung M471A1K43EB1-CWE rows, 2400, Attributes 1 | S76 indicates one rank each. Both say DIMM 0. Channel mode later resolved by U09 |
| D11 | LNVNB161216, No DPK | No PCB revision established |
| D12–D13 | Realtek 8822CE, LNV-5B10, CMN14D6 | S77–S79, S83. Blank battery capacities. Physical FRUs unknown |
| D17 | MQ04ABF100 JU0A2E and SATA HDD Healthy | S80–S81. Size difference fits geometry rounding. No detailed SMART or link speed |

## Checkpoint 021 — [LaptopCheck U08](DEVICE_RESULTS.md#laptopcheck-follow-up-u08)

| ID | Owner-supplied Windows reading | Interpretation and limits |
|---|---|---|
| D10 | P0 CHANNEL A and B each show 8 GiB, 64/64 bits, Speed 3200, configured 2400, rank field 1 | S76. Equal population, active mode confirmed separately in U09. S84 legacy array maximum converts to 64 GiB, above S01 tested 32 GB |
| D11 | LNVNB161216, No DPK, BIOS FECN18WW(V1.03), EC 1.18 | Confirms D06 firmware identifiers. Physical revision and FRU absent |
| D12 | SMP LNV-5B10 Li-I, 45,280 mWh design, 39,630 mWh full, 1,096 cycles | S65 battery report fills U07 blanks. Calculated retention 87.52%, wear 12.48% |
| D15 | S3, Hibernate and Fast Startup available. S1, S2 and S0 Low Power Idle unsupported by firmware. Hybrid Sleep unavailable under hypervisor | S65 availability report only. No suspend or resume test |

## Checkpoint 022 — [CPU-Z screenshots U09](CPU_Z_RESULTS.md)

| ID | CPU-Z observation | Limit |
|---|---|---|
| D10 | 16 GB DDR4, 2 × 64-bit active, 1197.6 MHz, 17-17-17-39, tRC 56, 1T. Two Samsung 8 GB modules | SPD Max Speed reads 2400 MHz. No programmed timings visible |
| D16 | Dali B1, 17h/18h stepping 1. L1D 2 × 32 KB, L1I 2 × 64 KB, L2 2 × 512 KB, L3 4 MB. Respectively 8, 4, 8 and 16 ways | Cache latency and replacement policy unknown |
| D11, D17 | Ryzen SOC 00, FCH 51, BIOS FECN18WW(V1.03), graphic interface Gen3 x16 | No PCB revision or storage lane mapping |
| D04 | Radeon C4 reports 1.99 GB DDR4 | Exact share of reserved memory unresolved |
