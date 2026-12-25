# Current hardware inventory — Checkpoint 022

Target: Lenovo E41-55, MTM **82FJ00A0IH**, India. Updated 2026-12-25 (workspace UTC clock).

This is the current inventory. [Checkpoint 010 inventory](history/HARDWARE_INVENTORY_010.md) preserves historical intake. Lenovo specifies **1 × 8 GB** for sale. The owner's screenshots show **16 GB**. No upgrade history is inferred.

## Installed-unit evidence

[Owner-supplied Windows results U07](DEVICE_RESULTS.md) add Realtek 8822CE 802.11ac PCI-E, active display CMN14D6 and battery name LNV-5B10. The [LaptopCheck follow-up U08](DEVICE_RESULTS.md#laptopcheck-follow-up-u08) fills the battery capacity gap.

Observations were transcribed in [DEVICE_EVIDENCE_AND_BOOT.md](DEVICE_EVIDENCE_AND_BOOT.md), D01–D09. Original images are not in the repository and were not independently reinspected in checkpoint 011. “Photograph verified” includes what a software screenshot displays; it is not an electrical measurement.

| Item | Current finding | Evidence and limit |
|---|---|---|
| Identity | Lenovo E41-55, full MTM 82FJ00A0IH | D01, photograph verified label; S59 confirms sales configuration, no serial-level parts list |
| CPU | Ryzen 3 3250U; OS reports 2 cores/4 logical processors | D02 and U07, Family 17h Model 18h stepping 1 |
| RAM | **16 GB**; Task Manager reports 2/2 slots, SODIMM, 2400 MHz | D03 and U07, 2 × 8 GiB Samsung M471A1K43EB1-CWE, one rank reported each. U08 reports 8 GiB on each of A and B. U09 confirms dual-channel DDR4-2400, 17-17-17-39, tRC 56, 1T |
| Usable/reserved memory | 13.9 GB usable, 2.1 GB hardware reserved | D04; do not assign the entire reservation to graphics |
| Drive | TOSHIBA MQ04ABF100 | D05 identifies installed model; S14–S16 now verify 1 TB, 5400 rpm, 128 MiB, SATA up to 6 Gbit/s, 512e, SMR and 7 mm model ratings; S16 pp. 9–12 confirms 5 V drive supply and queued ATA commands. U07 reports JU0A2E and SATA HDD Healthy. Link speed unknown |
| Firmware | FECN18WW V1.03, 14 January 2021; UEFI mode; EC version 1.18 | D06; version does not identify physical EC or flash chip |
| Baseboard software identifier | LNVNB161216, Version No DPK (U07–U08) | D06; not a verified PCB revision or FRU |
| Adapter | ADLX45NCC3A, 45 W, 20 V DC/2.25 A | D07, photograph verified label; not measured consumption |
| Battery | SMP LNV-5B10, Li-I, 1,096 cycles | U08 reports 45.28 Wh design and 39.63 Wh full, giving 87.52% retention and 12.48% estimated wear |
| Windows power options | S3, Hibernate and Fast Startup available | U08 reports S1, S2, Modern Standby and Hybrid Sleep unavailable |
| Interior assemblies | Fan, copper heatpipe/heatsink, two SO-DIMM sockets, coin-cell assembly, battery, wireless card/antenna leads, drive bay | D08, historical interior photo; loose RAM module visible, so not current population proof |
| OS and replacement history | Windows 10; owner reports no replacements | D09, owner report; not independently verified |

## Exact SKU documented

[Lenovo 82FJ00A0IH specifications and comparison](FACTORY_AND_CONFLICTS.md) (S59, F01–F09) identify FreeDOS, one 8 GB DDR4-2400 module, a 1 TB 5400 rpm HDD, HD TN display, stereo speakers, 2×2 802.11ac, 45 Wh battery and 45 W round-tip adapter. D09 reports Windows 10 and no replacements. Sales specifications do not explain the current RAM total or OS history.

## Manufacturer capabilities, not installed-part proof

| Area | Documented baseline | Source / applicability |
|---|---|---|
| Processor | Dali; 2 cores/4 threads; 2.6 GHz base/up to 3.5 GHz boost; 192 KB L1, 1 MB L2, 4 MB L3 | S03/A01–A02; product-level facts, not pipeline/cache-partition documentation |
| Processor power/package | 15 W default TDP, 12–25 W cTDP; 14 nm, FP5, 95°C Tjmax | S03/A03–A04; Lenovo setting, actual power and cooling performance unknown |
| Memory | CPU: two DDR4 channels, up to 2400 MT/s. Platform: two SO-DIMM slots, up to 32 GB tested | S03/A05; S01 p3/P03; does not prove active dual-channel or absolute capacity ceiling |
| Graphics / expansion | Radeon graphics, published graphics core count 3, 1200 MHz; PCIe 3.0 | S03/A05–A06; no shader count or board lane assignment inferred |
| Storage compatibility | One 2.5-inch SATA HDD plus one M.2 2242 PCIe 3.0 x4 SSD | S01 p3/P04; does not prove SSD or mounting hardware present |
| Audio / display / radio | ALC3287 platform codec; one/two 1.5 W speakers; HD/FHD 14-inch TN offerings; Wi-Fi 5/6 offerings | S01 pp3–5/P07/P10/P11; see U07 for current radio and monitor IDs |
| Battery / adapters | 45 Wh battery offering; 45/65 W round-tip adapter offerings; stated Rapid Charge requires 65 W | S01 pp3–4/P08–P09; see U08 for the installed pack estimate; owner's 45 W adapter does not establish that charging claim |
| Keyboard / touchpad | Six-row keyboard with multimedia Fn keys and no backlight. Two-button multi-touch pad, 52.3 × 92 mm | S01 p. 4, S02 pp. 48–49. Separate cables, exact controllers unknown |
| Ports | USB-C data only; USB-A, HDMI, RJ-45, audio and power offerings | S01 p5/P12; exact physical mapping not documented |

See the [assembly guide](ASSEMBLIES.md) for the cooling path, WLAN leads, display options, audio, input devices and CMOS/RTC battery.

See the [board and firmware review](MOTHERBOARD_AND_FIRMWARE.md) for the limits of software identifiers and connector evidence.

[CPU-Z U09](CPU_Z_RESULTS.md) identifies Dali B1, cache sizes and associativity, Ryzen SOC rev. 00, AMD FCH rev. 51 and Radeon Graphics C4 with 1.99 GB DDR4 reported. Both SPD profile tables are blank.

## Open conflicts and limits

- S02 HMM p22 has USB-C adapter-checking text, but S01 p5 specifies data-only USB-C. S60 p. 3 describes accessory power output. Laptop charging and video over USB-C are unsupported claims.
- S02 pp38–39 describes M.2 2280/2242 procedures for selected models; S01 lists 2242. Exact-MTM 2280 support remains unverified.
- U08 legacy array maximum 64 GiB is unverified for upgrades.
- PCB revision/FRU, chip markings, charging controller, regulators, rail values, sequencing and physical bus routes remain unknown.
- Serial-specific build and service history remain unknown.

Source IDs resolve in [SOURCE_REGISTER.md](SOURCE_REGISTER.md). See the [checklist](PHASE_1_CHECKLIST.md) for next actions. Previously supplied identity, CPU, BIOS and charger evidence need not be requested again.

## Checkpoint 012 research additions

- [Toshiba model specifications](TOSHIBA_MQ04ABF100.md): manufacturer documentation gap resolved for listed ratings; internal platter/head layout and actual condition remain unknown.
- [DDR4 foundations](DDR4_FOUNDATIONS.md): example-chip banks, commands, refresh and timing; no installed-module identity inferred.
- [CPU baseline](CPU_ARCHITECTURE_BASELINE.md): general execution/ISA lesson and Zen-generation applicability caution; see the [Model 20h comparison](RYZEN_3250U_ARCHITECTURE.md) and the checkpoint 019 correction. Comparable systems report 18h. U07 confirms the reported 18h signature, stepping 1.
