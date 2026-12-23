# Device evidence and boot architecture — checkpoint 006

## Evidence supplied in this session

U01–U06 refer respectively to the owner's Task Manager, System Information, Device Manager, adapter photo, bottom label and existing interior photo. Images were inspected in the conversation; originals are not committed because they contain personal identifiers. These transcriptions are portable evidence notes, not a substitute for independently examining the originals. Category Photograph verified below includes visual verification of what a software screenshot reports, not independent electrical measurement.

| ID | Observation | Classification | Limits |
|---|---|---|---|
| D01 | Bottom label identifies Lenovo E41-55, MTM 82FJ00A0IH | Photograph verified, U05 | Exact unit label corroborates target; public exact-SKU factory BOM still not retrieved |
| D02 | System model 82FJ; CPU Ryzen 3 3250U, 2 cores/4 logical processors | Photograph verified, U02 | OS-reported identification |
| D03 | Both Windows screenshots report 16 GB installed RAM; Task Manager reports 2 of 2 slots, SODIMM, speed 2400 MHz | Photograph verified, U01/U02 | Supersedes original 8 GB assumption. Per-module capacities, part numbers and active channel mode not established. Preserve UI unit; DDR effective rate is conventionally expressed MT/s |
| D04 | 13.9 GB total usable, 2.1 GB hardware reserved | Photograph verified, U01/U02 | Do not attribute the entire reservation to integrated graphics without further evidence |
| D05 | Toshiba MQ04ABF100 is reported under Disk drives | Photograph verified, U03 | Exact model string established; capacity/RPM/interface specifications require retrieved manufacturer documentation |
| D06 | BIOS FECN18WW (V1.03), 14 January 2021; UEFI mode; EC version 1.18; baseboard product LNVNB161216 | Photograph verified, U02 | SMBIOS product is not necessarily PCB silkscreen code or FRU; does not identify EC chip |
| D07 | Lenovo adapter model ADLX45NCC3A, 45 W, output 20 V DC/2.25 A | Photograph verified, U04 | Label rating, not measured output or power consumption |
| D08 | Interior shows fan, copper heatpipe/heatsink assembly, two SO-DIMM sockets, coin-cell assembly, battery, wireless card with antenna leads and drive bay | Photograph verified, U06 | Historic service state; loose RAM module lies above sockets. Cannot infer present module count from this image |
| D09 | Windows 10; no hardware replaced to date | Owner report | Not independent manufacturer verification; do not infer an upgrade merely from earlier brief discrepancy |

## Corrected project configuration

Use 16 GB as the current observed installed total. Keep the original brief intact as historical user input and explicitly supersede its 8 GB assumption here. The owner reports no replacements; the reason for the original 8 GB statement is unresolved, and no replacement history is invented. MTM identity is now photograph-corroborated, separately from factory BOM verification.

## Official PC boot architecture

S04: Microsoft Learn, Advanced troubleshooting for Windows boot problems, sections covering startup phases and the BIOS/UEFI file table. Retrieved 2026-12-23 (workspace clock).
https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/windows-boot-issues-troubleshooting

| ID | Statement | Category and applicability |
|---|---|---|
| B01 | Microsoft describes PreBoot, Windows Boot Manager, Windows OS Loader and Windows NT OS Kernel phases | Manufacturer verified OS documentation; general PC architecture |
| B02 | PC firmware performs POST and loads firmware settings; UEFI firmware starts the Windows Boot Manager EFI application | Manufacturer verified OS documentation; fits observed UEFI mode, not a recorded trace of this laptop |
| B03 | UEFI Windows loader is winload.efi; kernel is ntoskrnl.exe | Manufacturer verified, S04 BIOS/UEFI startup-component table |
| B04 | Kernel initialization loads the SYSTEM registry hive and additional BOOT_START drivers | Manufacturer verified, S04 startup phase explanation |

Educational sequence for this unit: firmware initialization/POST → UEFI Windows Boot Manager → Windows OS loader → kernel/drivers → operating-system services. First four phases are grounded in S04; mapping them to this machine is an engineering inference based on observed UEFI mode and owner-reported Windows 10. Exact BCD entries, partition map, firmware internals, timing and actual boot trace were not collected. This is not a board power-sequencing diagram. No boot repair commands were run or recommended.

Scope check: https://learn.microsoft.com/en-us/windows-hardware/drivers/bringup/boot-and-uefi was also retrieved. Its mobilestartup.efi, flashing and mobile battery-charge flows are not evidence of this Lenovo PC's boot implementation and are excluded from the model.

## Source attempt and remaining architecture work

Toshiba candidate https://storage.toshiba.com/internal-specialty-hdd/client-model/mq04ab-series returned no usable content in this retrieval. No drive specifications are promoted from memory or model-name inference.

AMD product-level CPU/cache/channel/PCIe specifications remain in MANUAL_AND_AMD.md. Detailed instruction pipeline/cache organization, HDD manufacturer datasheet, board power rails/ICs, firmware flash/EC markings and physical bus routing remain outstanding. Generic teaching diagrams must not claim verified device wiring. No raw photo identifiers, usernames or serial numbers are reproduced here.

## Focused next evidence

1. CPU-Z Memory and SPD pages for each populated slot, or the targeted Win32_PhysicalMemory query already provided, to resolve module capacities/part numbers and channel mode.
2. If existing higher-resolution photos are available: RAM label, readable PCB board code/revision, battery model and wireless-card model. No new disassembly needed.
3. Device Manager network-adapter name. No need to resend identity, CPU, BIOS or adapter evidence already received.

The existing photo contains a disconnected RAM module and may precede the screenshots. Its capture state is historical; do not treat it as a current inventory snapshot.
