# E41-55 Windows hardware findings — checkpoint 021

The owner supplied text from the [read-only PowerShell check](DEVICE_CHECK.md). U07 below records the relevant fields without the terminal prompt or account name. This is device-reported evidence provided by the owner. No new photographs, raw CPUID dump, electrical measurements or independent tests were collected. [Source references](SOURCE_REGISTER.md) describe the fields and comparisons.

## Initial Windows results (U07)

| Checklist item | U07 observation | Interpretation |
|---|---|---|
| D16 | CPU Family 23, Model 24, Stepping 1 | Decimal 23 and 24 convert to **17h and 18h**. The signature agrees with S74. The Model 20h A1 manual S21 has a different model number and cannot substantiate this unit's internals |
| D10 | Two rows, each 8 GiB Samsung M471A1K43EB1-CWE, ConfiguredClockSpeed 2400, Attributes 1, DeviceLocator DIMM 0 | **2 × 8 GiB**, consistent with D03. S76 identifies Attributes as the rank field. Each row indicates one rank. Duplicate locators prevent assigning individual rows to sockets |
| D11 | Product LNVNB161216, Version No DPK | Consistent with D06. No usable PCB revision or service part number in these fields (S67) |
| D12 | Realtek 8822CE Wireless LAN 802.11ac PCI-E NIC | Windows identifies the Wi-Fi adapter (S78). Consistent with the 11ac sales option. Bluetooth version, antenna performance and card FRU remain unverified |
| D12 | Battery name LNV-5B10, both capacity fields blank | Pack name only (S79). Missing values do not mean zero capacity. The 45 Wh sales rating cannot establish wear |
| D13 | Active monitor vendor CMN, product 14D6 | S77 and S83 support the **CMN14D6** identifier and Chimei Innolux vendor mapping. This does not uniquely establish a replacement part, native timing or which display was active |
| D17 | Disk index 0, TOSHIBA MQ04ABF100, firmware JU0A2E | Confirms D05 and adds drive firmware (S80). One disk appears in the output |
| D17 | Storage device 0, SATA, HDD, Healthy | Windows provider summary (S81). Consistent with the Toshiba record. No SSD appears in this snapshot. Physical slot occupancy, detailed SMART data and link speed remain unknown |

## Three distinctions that matter

**Module rating and operating speed.** The exact part is listed as DDR4-3200, 1Rx8 by a secondary supplier (S82). The controller supports up to DDR4-2400 (A05) and both module records report 2400. A faster-rated part can run at the platform rate. Rank describes selection within a module. It does not establish how many channels the controller is using. Retain the 19.2/38.4 GB/s figures as conditional arithmetic only.

**Disk sizes.** Win32_DiskDrive returned 1,000,202,273,280 bytes. The physical storage provider returned 1,000,204,886,016 bytes. The difference is 2,612,736 bytes, about 2.49 MiB. S80 describes geometry-based size calculation. Using an illustrative geometry of 255 tracks × 63 sectors × 512 bytes gives 8,225,280 bytes per cylinder. The larger value contains 121,601 whole such cylinders with exactly 2,612,736 bytes left over. The smaller value is precisely the whole-cylinder product. This fits rounding by the reporting layer. The geometry was not measured. The difference alone supplies no evidence of lost files, a damaged disk or an extra partition.

**Factory and present configuration.** S59's one 8 GB module describes the sales SKU. The two Windows records describe present memory. Neither tells us when, why or by whom the configuration changed. The earlier report of no replacements remains recorded.

## LaptopCheck follow-up (U08)

The owner supplied the 24 December 2026 LaptopCheck summary. This follow-up fills the earlier battery gap and distinguishes the two memory records. Only selected hardware fields are reproduced.

### D10 — Which channels are populated?

| BankLabel | DeviceLocator | Samsung part | Capacity | Speed / configured (MT/s) | Data / total bits | Rank field |
|---|---|---|---|---|---|---|
| P0 CHANNEL A | DIMM 0 | M471A1K43EB1-CWE | 8 GiB | 3200 / 2400 | 64 / 64 | 1 |
| P0 CHANNEL B | DIMM 0 | M471A1K43EB1-CWE | 8 GiB | 3200 / 2400 | 64 / 64 | 1 |

Both channels have equal reported capacity. The repeated slot name is distinguished by BankLabel (S76). This layout is consistent with dual-channel operation. InterleavePosition and InterleaveDataDepth are blank. There is no direct controller reading to confirm active mode or identify which physical socket is A.

The array reports two devices, Location 3 (motherboard) and Use 3 (system memory). The legacy SMBIOS Type 16 MaxCapacity value of 67,108,864 KiB converts to 64 GiB by dividing by 1,048,576. Microsoft deprecates this field (S84). Treat it as firmware metadata only. Lenovo tested up to 32 GB (S01), the older guide lists 16 GB (S60) and this machine reports 16 GiB installed. A 64 GiB upgrade remains unverified.

### D11 — What does the board identify?

WMI and the registry agree on LENOVO LNVNB161216, version `No DPK`, for E41-55 type 82FJ. PartNumber, Model and SKU are blank on the baseboard record. The system SKU describes the computer. Neither interface supplies a PCB revision or board FRU. BIOS FECN18WW(V1.03), released 14 January 2021, and embedded controller fields 1 and 18 agree with D06. These are firmware versions.

### D12 — How much capacity remains?

Battery management data was unavailable. The Windows `powercfg /batteryreport` summary (S65) identifies SMP LNV-5B10, chemistry code Li-I, with 1,096 reported cycles.

| Quantity | Calculation | Result |
|---|---|---|
| Design energy | 45,280 mWh ÷ 1,000 | 45.28 Wh |
| Estimated full charge | 39,630 mWh ÷ 1,000 | 39.63 Wh |
| Capacity difference | 45.28 − 39.63 | 5.65 Wh |
| Capacity retained | 100 × 39,630 ÷ 45,280 | **87.52%** |
| Estimated wear | 100 × 5,650 ÷ 45,280 | **12.48%** |

The design figure agrees with the nominal 45 Wh sales specification to the nearest Wh. Use the pack's own design figure for the calculation. This snapshot estimates energy available when full. Current charge, runtime under load, safety and remaining service life cannot be inferred from the ratio or cycle count alone.

### D15 — Which power states does Windows offer?

`powercfg /a` (S65) lists Standby (S3), Hibernate (S4) and Fast Startup as available. Fast Startup is a startup option. Windows attributes unavailable S1, S2 and S0 Low Power Idle (Modern Standby) to firmware and unavailable Hybrid Sleep to the hypervisor. This describes the current configuration. Actual transitions, wake behavior and power rails were not tested.

## Remaining priorities

- **For a channel-specific illustration**, the active memory controller mode is the most useful missing field. An existing CPU-Z Memory tab showing Channel # and DRAM Frequency, or an equivalent controller report, would settle it. There is no need to repeat the PowerShell check.
- **For a physical board replica**, FRU and revision markings and matching board documentation remain necessary. Until then keep a functional map.
- The current educational lessons can use the observations above without exact rail timing, firmware settings, SMART history, accessory current or SSD mounting claims.
