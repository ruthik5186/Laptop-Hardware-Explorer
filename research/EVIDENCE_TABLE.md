# Current Phase 1 evidence register — Checkpoint 011

Updated 2026-12-23 (workspace UTC clock). Target: Lenovo E41-55 **82FJ00A0IH**, observed **16 GB RAM**. Phase 1 remains incomplete.

This register replaces the historical intake as the current index. [Checkpoint 010 register](history/EVIDENCE_TABLE_010.md) preserves earlier claims and access logs. Claim IDs are retained; D-series observations supersede the intake's 8 GB/unidentified-device statements. Source definitions are in [SOURCE_REGISTER.md](SOURCE_REGISTER.md).

## Classification rules

Use Manufacturer verified, Exact SKU documented, Platform-level specification, Photograph verified, Engineering inference, or Unknown / needs investigation. Source authority and device applicability are separate: a protocol document verifies a general fact without verifying its use on this motherboard. Linux documentation is labelled **Platform-level specification (general software/protocol documentation)**, not manufacturer verification. Owner reports remain explicitly identified as provenance under Unknown / needs investigation until corroborated. No factory BOM row currently qualifies as Exact SKU documented.

## Current device evidence

| IDs | Current claim | Category | Source/location | Limits |
|---|---|---|---|---|
| D01 | Full MTM 82FJ00A0IH on device label | Photograph verified | U05, DEVICE_EVIDENCE_AND_BOOT.md | Factory BOM not retrieved |
| D02 | Ryzen 3 3250U, 2 cores/4 logical processors | Photograph verified | U02, same file | Screenshot-reported identification |
| D03–D04 | 16 GB RAM; 2/2 slots, SODIMM, displayed 2400 MHz; 13.9 GB usable/2.1 GB reserved | Photograph verified | U01/U02, same file | Module layout/channel mode and reservation cause unknown |
| D05 | TOSHIBA MQ04ABF100 drive model | Photograph verified | U03, same file | Drive ratings not manufacturer verified |
| D06 | UEFI; FECN18WW V1.03; EC 1.18; LNVNB161216 baseboard identifier | Photograph verified | U02, same file | Not physical chip or PCB/FRU identification |
| D07 | ADLX45NCC3A, 45 W, 20 V/2.25 A adapter label | Photograph verified | U04, same file | Not measured power |
| D08 | Cooling, RAM sockets, coin cell, battery, radio/antenna leads and drive bay visible | Photograph verified | U06, same file | Historical service photo; not current module-count proof |
| D09 | Windows 10, no replacements reported | Unknown / needs investigation; owner-report provenance | Owner statement, same file | No independent OS/history verification |

U01–U06 originals were inspected in the earlier session only; checkpoint 011 carries forward recorded observations, not a new image inspection.

## Existing manufacturer and boot research

| IDs | Verified scope | Category | Source/location | Limits |
|---|---|---|---|---|
| P01–P02 | Processor offering and AMD SoC platform | Platform-level specification | S01 pp2–3; VERIFIED_PLATFORM_FINDINGS.md | Device identity comes from D02 |
| P03 | Two DDR4-2400 SO-DIMM slots; dual-channel capable; up to 32 GB tested | Platform-level specification | S01 p3 | Active channel mode unknown |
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
| N07 | S3 retains system memory; S4 saves OS context in a hibernate file; available states depend on platform | Manufacturer verified (OS documentation) | S10 introduction and S3/S4 | S3/S4/Modern Standby support on this laptop not established |
| N08 | Example buck stage contains switch, inductor, diode or synchronous switch, input/output capacitors | Manufacturer verified (general engineering) | S11 §1/Fig1-1 p2 | Not an identified laptop regulator/charging circuit |
| N09 | Input capacitance supports switching input demand; output capacitance/ESR affect ripple/transient response | Manufacturer verified (general engineering) | S11 §§6–7 p5 | Board values, parts and compensation unknown |
| N10 | libATA supports ATA host controllers/devices; high-level preparation follows DMA mapping and command issue activates the prepared command | Platform-level specification (Linux software example) | S12 Introduction / High-level taskfile hooks | Not Windows code, exact SATA controller identity or a captured HDD transaction |
| N11 | Linux PCI discovery notifies a matching driver; initialization includes resources, DMA setup and interrupt handling | Platform-level specification (Linux software example) | S13 §1.1 | Not exact installed devices, PCIe lane allocation or physical protocol verification |
| C01–C03 | Conceptual CPU/memory/storage, power-function and boot diagrams | Engineering inference | POWER_AND_DATA_FLOW.md; S01–S04/S09–S11 and D01–D09 | Functional teaching maps; no physical routes, rails or timing asserted |

## Unresolved evidence, not claims

Exact factory BOM; RAM module identity/ranks/timings/channel mode; Toshiba ratings; CPU pipeline/cache organization; board FRU/revision, IC identities and rails; actual battery, WLAN, panel and audio variants; SATA/PCIe detailed research; physical bus topology. See [PHASE_1_CHECKLIST.md](PHASE_1_CHECKLIST.md).

R01 (USB-C inconsistency), R02 (M.2 2280 applicability) and R03 (capability versus active memory mode) remain open. R03's old 8 GB reference is superseded by D03; channel-mode uncertainty remains.
