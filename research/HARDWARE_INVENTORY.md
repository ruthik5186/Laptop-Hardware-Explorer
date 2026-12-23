# Hardware inventory — Lenovo E41-55 MTM 82FJ00A0IH

## Current observed configuration — supersedes historical intake below

Owner photographs corroborate full MTM 82FJ00A0IH. Windows reports Ryzen 3 3250U, **16 GB RAM**, two slots used, SODIMM, speed displayed as 2400 MHz, Toshiba MQ04ABF100, and UEFI BIOS FECN18WW V1.03. Adapter label confirms 45 W, 20 V/2.25 A. Owner reports Windows 10 and no hardware replacements. See DEVICE_EVIDENCE_AND_BOOT.md for exact provenance and limits. Current module capacities/channel mode, drive datasheet details, board FRU/PCB revision and IC identities remain unresolved. Historic statements below saying no device evidence was supplied or 8 GB was installed are superseded.

Latest update: official HMM explicitly covers MT 82FJ and documents cooling, CMOS battery, WLAN and other service assemblies. AMD confirms the processor capabilities in MANUAL_AND_AMD.md. These do not identify the owner's installed FRUs. M.2 2280 appears in the HMM for selected models, but remains unverified for this MTM; PSREF lists 2242.

## Independently confirmed hardware

No installed component has yet been independently confirmed for this individual laptop. Lenovo's official platform specification has now been verified: see VERIFIED_PLATFORM_FINDINGS.md for source S01 and claims P01–P13. Platform capabilities include two DDR4-2400 SO-DIMM slots, up to 32 GB tested memory, and simultaneous 2.5-inch SATA HDD/M.2 2242 PCIe SSD support. Actual module arrangement and drive identities remain unknown.

## User-reported configuration

| Item | Reported configuration | Evidence register |
|---|---|---|
| Laptop | Lenovo E41-55; 82FJ00A0IH; India | E01 |
| CPU | AMD Ryzen 3 3250U | E02 |
| Memory | 8 GB DDR4 total | E03 |
| Storage | 2.5-inch SATA HDD | E04 |

These reports define the research target and must not be replaced with another E41-55 variant.

## Unconfirmed inventory and compatibility

- Memory: number of slots and installed modules, per-module size/model, speed, ranks, channel mode, maximum supported configuration.
- HDD: manufacturer/model, capacity, rotational speed, height, SATA link characteristics.
- Expansion: M.2 slot presence, supported device types, form factors and coexistence with the HDD.
- Motherboard: FRU, revision, layout, processor package and component markings.
- Electronics: power-management devices, MOSFETs, BIOS flash, embedded controller, passives, rail values and wiring.
- Assemblies: battery model/capacity, charger rating, cooling assembly, display panel, wireless card, speakers, keyboard, touchpad and RTC/CMOS power implementation.

## Minimum useful evidence from the owner

1. Model-label photograph with serial number and other unnecessary identifiers redacted.
2. System-information screenshot showing laptop model, processor and installed memory; redact username, machine name and identifiers.
3. Memory-module information (for example CPU-Z SPD for each populated slot) and the storage device's model string. No software installation is required if equivalent reports already exist.
4. Existing clear interior/board photographs, if available, including readable board identifiers and component labels. Do not open or power a disassembled laptop for this request.

Official documents can establish platform capabilities; actual device reports and photographs are needed to establish the current installed configuration. Further requests should follow the evidence gaps rather than requiring unnecessary disassembly.
