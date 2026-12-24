# Inside My Laptop — Phase 1 research report

**Lenovo E41-55 · 82FJ00A0IH · Checkpoint 020 · 24 December 2026 UTC**

**Ready for owner review.** The evidence supports a model of this laptop at the level of assemblies, capabilities and functional paths. It does not support a trace-accurate motherboard, a measured boot sequence or a reconstruction of every installed chip. All six research areas in [the brief](../PROJECT_BRIEF.md) §4 are covered below. The final section lists the limits that still need review.

## Which configuration should the project show?

Use the recorded **Ryzen 3 3250U, 16 GB RAM and Toshiba MQ04ABF100** as the device baseline. Show Lenovo's original sales options separately. This resolves the original 8 GB discrepancy without inventing a service history.

| Item | Exact SKU documented by [Lenovo S59](https://psref.lenovo.com/api/model/pdfexport/singleModel?model_code=82FJ00A0IH&country_code=IN) | Recorded unit evidence |
|---|---|---|
| Processor | Ryzen 3 3250U, integrated Radeon | D02 agrees on CPU, two cores and four logical processors. U07 reports 17h/18h stepping 1 |
| Memory | One 8 GB DDR4-2400 SO-DIMM | D03–D04 show 16 GB, 2/2 slots used, 13.9 GB usable and 2.1 GB reserved. U07 gives 2 × 8 GiB Samsung M471A1K43EB1-CWE, one rank reported each, configured 2400 |
| Storage | 1 TB 5400 rpm 2.5-inch HDD | D05 identifies the Toshiba model. U07 reports JU0A2E, SATA HDD Healthy and no second disk |
| Software | FreeDOS | D06 records UEFI. D09 reports Windows 10 and no replacements |
| Power | 45 Wh battery and 45 W round-tip adapter | D07 confirms 20 V, 2.25 A on the adapter. U07 reports LNV-5B10 with blank capacity fields |
| Other options | HD TN, stereo speakers, 2×2 Wi-Fi 5, Bluetooth 5.1, unlit Indian English keyboard | D08 shows a wireless card and leads. U07 reports Realtek 8822CE and active monitor CMN14D6 |

**Evidence convention.** D01–D08 are earlier label, photograph and screenshot transcriptions. Originals were not re-inspected for this report. D09 is an owner report. [U07](DEVICE_RESULTS.md) is the owner’s supplied Windows output. F01–F09 describe the sales model. Platform options and component ratings apply only at their stated scope. Worked examples and functional paths are engineering inferences. See the [inventory](HARDWARE_INVENTORY.md), [claim register](EVIDENCE_TABLE.md), [source links](SOURCE_REGISTER.md) and [conflict decisions](FACTORY_AND_CONFLICTS.md). No diagnostic tests or electrical measurements were performed.

## What happens inside the laptop?

### A. Processor

AMD identifies the 3250U as Dali with two cores, four threads, 2.6 GHz base and up to 3.5 GHz boost. It lists 192 KB L1, 1 MB L2 and 4 MB L3 (A01–A06). Two threads on a core can use otherwise idle resources and also contend for them. Four logical processors do not imply four physical cores or a fixed speedup.

The owner’s Windows identifier and ten comparable 82FJ submissions report Family 17h Model 18h stepping 1 (X08–X09). The cache totals also fit Model 20h A1, so they cannot identify the revision. Treat S21 as a comparison only. The [architecture comparison](RYZEN_3250U_ARCHITECTURE.md) separates the reference model from AMD's product data and a broader [instruction execution lesson](CPU_ARCHITECTURE_BASELINE.md). Exact pipeline widths and timings remain outside the verified model (X01–X07).

### B. Memory

For a CPU load, address translation locates the physical page. A cache miss can send a request to the memory controller. A DDR4 controller selects a rank and bank. When the row is closed it activates the row, sense amplifiers restore cell charge, and a column read returns a burst. An open row can save work. CPU and integrated graphics traffic may compete for memory bandwidth (M01–M09, X06).

At 2400 MT/s a 64-bit payload path has a theoretical peak of 19.2 GB/s. Two independent paths yield 38.4 GB/s under the same assumptions. Neither is a benchmark. Two occupied slots do not establish dual-channel operation. Lenovo's later 32 GB platform test result, the older guide's 16 GB ceiling and this unit's 16 GB observation answer different questions. See [DDR4 organization and timing](DDR4_FOUNDATIONS.md) and R03.

### C. Storage

The [Toshiba model documents](TOSHIBA_MQ04ABF100.md) specify a 1 TB, 5400 rpm, 7 mm drive with a 128 MiB buffer, 512-byte logical sectors, 4096-byte physical sectors and drive-managed shingled recording. Half a revolution averages 5.56 ms for random arrival. Seek, queueing and transfer add separate delays. The SATA rating of up to 6 Gbit/s describes the interface (T01–T12).

An illustrative SATA read sends an ATA command, returns data and reports status while the controller transfers bytes into RAM. A NAND SSD replaces positioning with page mapping and block reclamation. A PCIe NVMe SSD also changes the host command path. Lenovo lists M.2 2242 PCIe 3.0 ×4. A selected-model 2280 procedure does not settle mounting here. See [storage paths](STORAGE_PATHS.md) and [PCIe queues](PCIE_NVME_USB.md).

### D. Motherboard and firmware

The [board review](MOTHERBOARD_AND_FIRMWARE.md) maps processor packaging, power components, memory, storage, internal cables and external connectors to evidence (H01–H10). AMD specifies FP5. The reported baseboard product is LNVNB161216. Neither identifies a service board revision. Lenovo lists no fingerprint reader for this model despite the family service illustration.

D06 records FECN18WW V1.03 and EC 1.18. Firmware code can reside in nonvolatile flash. An embedded controller can coordinate system events and power policy. These versions do not identify a flash package, the controller silicon or how the images are stored. The [power and data diagrams](POWER_AND_DATA_FLOW.md) show functional relationships only.

### E. Power, cooling and assemblies

The 45 W adapter rating covers a shared power budget. In the [charging example](BOARD_POWER_AND_CHARGING.md), higher system demand can leave less for charging. MOSFET switches, inductors and capacitors regulate supply to loads. Lenovo's stated Rapid Charge condition calls for 65 W. Use the dedicated laptop power input. Power supplied to a USB-C accessory does not establish laptop charging through that port (N23–N27, R01).

Heat crosses the thermal interface, moves along the heatsink assembly and leaves through airflow. Poor contact and restricted airflow affect different steps. The [assembly guide](ASSEMBLIES.md) also explains Wi-Fi antennas, LCD light modulation, speaker motion, keyboard scanning, touch contacts and the RTC backup battery. The coin cell and rechargeable main pack serve different purposes (J01–J09).

### F. Startup and communication

In the [Windows startup example](MOTHERBOARD_AND_FIRMWARE.md), firmware initializes hardware and performs POST. UEFI starts Windows Boot Manager, which selects the OS loader. The loader prepares the kernel and drivers. ACPI descriptions provide platform information to the OS (B01–B06). This sequence is conditional on the reported Windows environment.

[Bus fundamentals](PROTOCOL_AND_POWER_FOUNDATIONS.md) distinguish clocked I²C exchanges, SMBus management transactions and chip-selected SPI communication. [USB and PCIe examples](PCIE_NVME_USB.md) show host-scheduled USB transfers and PCIe requests. A PCIe read response can deliver an NVMe command to the SSD. A later NVMe completion reports the storage result (N01–N22). These examples do not establish the buses used by individual internal devices.

## Failure analysis

The [diagnostic guide](HARDWARE_DIAGNOSTICS.md) covers eight scenarios (K01–K08). Start with the last working stage, compare independent observations and record recurrence. For example, a machine that shows firmware setup but cannot load Windows has completed some initialization. A storage retry or unexpected-shutdown event alone cannot select a failed component. No fault or repair is claimed.

## Unresolved hardware details and review decision

**Priority.** The [device check results](DEVICE_RESULTS.md) establish the reported CPU signature and two equal-capacity RAM records. Active channel mode remains open. Board markings matter for an exact physical map. Drive health and firmware policy can stay unspecified for general lessons.

The [checklist](PHASE_1_CHECKLIST.md) tracks the evidence needed to change each conclusion. Existing records are sufficient for this review. No new disassembly is requested.

| Open question | Evidence that could settle it | Proposed treatment until then |
|---|---|---|
| D10 — socket mapping, profiles, active timing, channel mode and reservation cause | Per-slot SPD plus runtime memory and resource reports | Show two 8 GiB modules. Leave channel mode and reserved-memory ownership open |
| D11, D14 — board FRU, PCB revision, flash, EC, power ICs, connectors, rails and sequence | Readable existing part markings and matching board documentation | Label functions only. No pinouts, trace overlays, rail values or precise power sequence |
| D12–D13 — physical battery, radio and panel part numbers, audio, inputs, cooling and RTC parts | Existing part records, labels or device IDs appropriate to each assembly | Distinguish sales options from present parts. Leave condition and exact replacements unknown |
| D15 — boot settings, ACPI resources, EC events and sleep states | Existing firmware, OS power and boot reports | Use the reference boot path. Leave installed policy and timing open |
| D16 — cache details and internal organization for the reported Model 18h | CPUID family, model, stepping and cache data plus applicable AMD documentation | Use AMD product totals only. Omit unsupported cycle counts |
| D17 — detailed condition, controller mode, negotiated link, partitions and physical M.2 mounting | Existing drive health, controller and disk inventory records | Use Toshiba ratings and illustrative requests only |
| R01–R03 — USB-C accessory current, 2280 bracket, RAM and OS history | Exact port and mounting documentation or existing build and service records | Retain documented capabilities. Leave unsupported upgrades and chronology open |

**Decision pending.** The proposed scope is to accept these limits for Phase 1 while keeping them visible in later design work. If a particular detail requires exact physical reproduction, keep that item open for supporting evidence. No owner acceptance, Phase 2 approval or implementation decision has been recorded.
