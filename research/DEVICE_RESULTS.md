# E41-55 Windows hardware findings — checkpoint 020

The owner supplied text from the [read-only PowerShell check](DEVICE_CHECK.md). U07 below records the relevant fields without the terminal prompt or account name. This is device-reported evidence provided by the owner. No new photographs, raw CPUID dump, electrical measurements or independent tests were collected. [Source references](SOURCE_REGISTER.md) describe the fields and comparisons.

## What changed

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

## Remaining priorities

- **For a channel-specific illustration**, the active memory controller mode is the most useful missing field. An existing CPU-Z Memory tab showing Channel # and DRAM Frequency, or an equivalent controller report, would settle it. There is no need to repeat the PowerShell check.
- **For a physical board replica**, FRU and revision markings and matching board documentation remain necessary. Until then keep a functional map.
- **For a battery wear estimate only**, compare Design Capacity and Full Charge Capacity in the Installed batteries section of an existing Windows battery report (S65), if populated. Do not infer wear from the name or share the full report.
- The current educational lessons can use the observations above without exact rail timing, firmware settings, SMART history, accessory current or SSD mounting claims.
