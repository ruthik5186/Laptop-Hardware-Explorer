# Source register — Checkpoint 022

Consolidation date: **2026-12-25, workspace UTC clock**. Sources S14–S19 were retrieved on 2026-12-23 during the interrupted checkpoint-012 work and reviewed before this update. Earlier retrieval records below retain their original dates.

**Current update:** Toshiba MQ04ABF100 manufacturer ratings are now verified (S14–S16). DDR4 example-chip documentation is available (S17). S20–S22 add AMD family and model references with a provisional Dali mapping. S26–S35 cover memory cells, modules and storage paths. S36–S46 add PCIe, NVMe, USB, power and SMBus sources. S47–S58 support the assembly guide. S59–S66 cover the exact SKU, shared Lenovo guide and diagnostics. S67–S73 cover board identity and firmware roles. S74–S81 add comparative processor records and Windows field references. Dates here record retrieval, not the date of the owner's photographs. No raw personal photos or full proprietary manuals are redistributed. Source access can change; use the document identity and section, not a successful HTTP status alone.

## Existing sources

S01, S02 and S04 below are inherited from earlier research records, not freshly re-downloaded in checkpoint 011. S03 was re-retrieved and its relevant product fields read again. See [EVIDENCE_TABLE.md](EVIDENCE_TABLE.md) for claims and applicability.

| ID | Publisher / document | Revision and locator | URL |
|---|---|---|---|
| S01 | Lenovo, E41-55 PSREF | July 13, 2023; pp2–5; earlier retrieval recorded 2026-12-23 | https://psref.lenovo.com/syspool/Sys/PDF/Lenovo/Lenovo_E41_55/Lenovo_E41_55_Spec.pdf |
| S02 | Lenovo, E41-55 Hardware Maintenance Manual | First Edition, September 2020; p23 for MT82FJ, pp36–48 for assemblies; earlier retrieval 2026-12-23 | https://download.lenovo.com/consumer/mobiles_pub/e41_55_hmm.pdf |
| S03 | AMD, Ryzen 3 3250U Drivers and Downloads | No document revision shown; Specifications, Connectivity, Graphics Capabilities; rechecked 2026-12-23 | https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-3000-series/amd-ryzen-3-3250u.html |
| S04 | Microsoft Learn, Advanced troubleshooting for Windows boot problems | Startup phases / BIOS-UEFI component table; earlier retrieval 2026-12-23 | https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/windows-boot-issues-troubleshooting |

Device sources U01–U06 and D09 are documented in [DEVICE_EVIDENCE_AND_BOOT.md](DEVICE_EVIDENCE_AND_BOOT.md). Those are transcribed earlier observations and owner report, not public manufacturer sources.

## Sources added in checkpoint 011

All nine were retrieved successfully and read on 2026-12-23. Microsoft HTML contains generic authorization UI text, but the article bodies and cited sections were present and readable. No authentication or access bypass was used. PDF titles/revisions were checked in extracted text; NXP p8 and TI p2 were also visually inspected.

| ID | Publisher / document | Revision / cited location | URL | Applicability |
|---|---|---|---|---|
| S05 | NXP, UM10204, I²C-bus specification and user manual | Rev7.0, 1 October 2021; §3.1.1 p8, §§3.1.4–6 pp9–10, §3.1.10 p13 | https://www.nxp.com/docs/en/user-guide/UM10204.pdf | General I²C protocol, not board wiring |
| S06 | Linux kernel documentation, Overview of Linux kernel SPI support | Page body dated 02-Feb-2012; rendered docs identify 7.4.0; “What is SPI?” and clock modes | https://docs.kernel.org/spi/spi-summary.html | General protocol explanation; not proof Windows uses Linux code |
| S07 | Linux kernel documentation, SMBus protocol summary | Live unversioned page; introduction, Read Byte, Read Word and block operations | https://docs.kernel.org/i2c/smbus-protocol.html | Transaction overview, not full normative electrical/timing specification |
| S08 | Microsoft Learn, USB device layout | Last updated 2024-11-22; introduction / Single interface device | https://learn.microsoft.com/en-us/windows-hardware/drivers/usbcon/usb-device-layout | USB software/device model; not actual laptop descriptors |
| S09 | Microsoft Learn, ACPI system description tables | Last updated 2025-04-30; introduction and RSDP/RSDT sections | https://learn.microsoft.com/en-us/windows-hardware/drivers/bringup/acpi-system-description-tables | General table mechanism only; excludes platform-specific ARM/table requirements |
| S10 | Microsoft Learn, System Sleeping States | Last updated 2025-05-01; introduction and S3/S4 sections | https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/system-sleeping-states | State semantics, not this laptop's supported states |
| S11 | Texas Instruments, Basic Calculation of a Buck Converter's Power Stage | SLVA477C, December 2011, revised September 2026; §1/Fig1-1 p2, §§6–7 p5 | https://www.ti.com/lit/an/slva477c/slva477c.pdf | Generic integrated-switch buck stage in continuous conduction; not Lenovo-specific |
| S12 | Linux kernel documentation, libATA Developer’s Guide | Live page; Introduction and High-level taskfile hooks | https://docs.kernel.org/driver-api/libata.html | Linux ATA command/driver illustration, not a Windows trace or normative SATA specification |
| S13 | Linux kernel documentation, How To Write Linux PCI Drivers | Rendered docs identify 7.4.0; §1.1 Structure of PCI drivers | https://docs.kernel.org/PCI/pci.html | Linux discovery/resource/DMA illustration, not PCIe wire-level protocol |

S11 was obtained through https://www.ti.com/lit/an/slva477b/slva477b.pdf, which redirected to revision C with a server timestamp query. The source citation above omits that transient query and names the actual revision read. It is an application note, not a laptop-component datasheet.

## Retrieval limitations in checkpoint 011

These are access results, not supporting evidence or proof documents do not exist. The useful progress is the nine sources above, not failed lookups.

| Route | Result | Decision |
|---|---|---|
| https://uefi.org/specs/ACPI/6.5/01_Introduction.html and /16_Waking_and_Sleeping.html | HTTP 403 | Used Microsoft documentation for a narrower ACPI/sleep baseline; no ACPI specification text claimed read |
| https://www.kingston.com/en/memory/server-memory/memory-bandwidth ; https://www.kingston.com/en/blog/pc-performance/mts-vs-mhz ; https://www.kingston.com/dataSheets/KVR24S17S8_8.pdf | HTTP 403 | No new DDR4 claims; candidate module would only be an example, never installed-module evidence |
| https://www.amd.com/en/products/processors/laptop/ryzen/3000-series/amd-ryzen-3-3250u.html | HTTP 404 | Existing S03 support page still works and was rechecked; no architecture manual obtained |
| https://storage.toshiba.com/internal-specialty-hdd/client-model/mq04ab-series | HTTP 404 | Prior candidate checked; no drive facts obtained |
| https://toshiba.semicon-storage.com/ap-en/storage/product/data-storage-products.html | HTTP 404 | No catalog facts obtained |
| https://www.toshiba-storage.com/products/ | HTTP 403 | No catalog facts obtained |
| https://storage.toshiba.com/ | HTTP 200, redirected to /home | Followed published /internal-specialty-hdd link; retrieved page exposed no matching MQ04/client/mobile/PDF links in the inspected anchors |
| https://storage.toshiba.com/internal-specialty-hdd/sitemap | HTTP 404 despite link on manufacturer home page | Broken navigation is not proof of discontinued documentation |
| https://www.intel.com/content/www/us/en/docs/programmable/683488/16-0/pci-express-protocol.html | HTTP 404 | Candidate general PCIe source unavailable; no Intel platform details imported |
| https://www.sata-io.org/ | HTTP 403 | Detailed SATA protocol research remains open |

Next document work: a manufacturer-linked applicable AMD manual, an explicit MQ04ABF100 manufacturer record, accessible DDR4 technical references, and PCIe/SATA documentation. Do not repeat failed guessed download paths as progress.

Additional retrievals: https://www.micron.com/products/memory/dram-components/ddr4-sdram returned HTTP 200 but only a 233-byte “Request Rejected” page; it supplies no DDR4 evidence. https://www.seagate.com/blog/how-do-hard-drives-work/ returned HTTP 404. S12 contains visibly historical implementation text elsewhere (including a yet-to-be-merged NCQ reference); only the introductory library role and high-level preparation/issue hooks are used, not those obsolete implementation details.


## Sources added in checkpoint 012

All six sources below were retrieved on 2026-12-23. Document identities and cited sections were read; Toshiba overview pp1–2 and the DDR4 feature page were visually checked. No claim that the complete 357-page DDR4 document was reviewed is made.

| ID | Publisher / document | Revision / cited locations | URL | Applicability |
|---|---|---|---|---|
| S14 | Toshiba, MQ04AB series product page | Live page: Lineup, Key Features, Technology introduction, Documents | https://toshiba.semicon-storage.com/ap-en/storage/product/internal-specialty/pc/articles/mq04ab-series.html | Explicit MQ04ABF100 model mapping and manufacturer-linked downloads |
| S15 | Toshiba, Client HDD MQ04AB Series Product Overview | Rev02, April 2020, pp1–2 and footnotes | https://toshiba.semicon-storage.com/content/dam/toshiba-ss-v3/master/en/storage/product/internal-specialty/cHDD-MQ04AB_product-overview_r2s.pdf | Explicit MQ04ABF100 column; no MQ04ABD200 substitution |
| S16 | Toshiba, Client HDD MQ04AB Series Product Manual | Rev01, February 2018; pp1–2 and p5 | https://toshiba.semicon-storage.com/content/dam/toshiba-ss-v3/master/en/storage/product/internal-specialty/cHDD-MQ04AB_Product-Manual.pdf | Explicit MQ04ABF100 model and dimensions; not a teardown or current health report |
| S17 | Alliance Memory, 8Gb (x8, x16) DDR4 SDRAM, AS4C1G8D4B / AS4C512M16D4B | Rev1.0 September 2024; pp1–2,18,30,40,131–133 | https://www.alliancememory.com/wp-content/uploads/AllianceMemory_AS4C512M16D4B_AS4C1G8D4B_8Gb_DDR4_Datasheet_Rev1.0_Sep2024.pdf | General DDR4 lesson using explicitly identified example chips; not installed-part proof |
| S18 | AMD, Zen Core Architecture | Live page: Evolution of Zen Architecture, Zen, Zen 2; boost footnote GD-150 | https://www.amd.com/en/technologies/zen-core.html | Generation/context and boost qualification only; not detailed Dali documentation |
| S19 | Computation Structures, Chapter 14, Instruction Set Architectures | §§14.2.2–14.3; no revision date established | https://computationstructures.org/notes/isas/notes.html | General educational CPU model/ISA abstraction; not x86 encoding or 3250U implementation |

### Verified discovery paths

- Toshiba storage home https://toshiba.semicon-storage.com/ap-en/storage.html → published PC link https://toshiba.semicon-storage.com/ap-en/storage/product/internal-specialty/pc.html → S14 → S15/S16. This new path, rather than the previously unsuccessful data-storage-products/client-hdd paths, resolved the model-specific retrieval problem.
- Alliance Memory home https://www.alliancememory.com/ → https://www.alliancememory.com/product/ddr4-sdram/ → https://www.alliancememory.com/AS4C512M16D4B/ → S17. The publicly linked PDF has a Confidential footer; only paraphrased findings and citations are committed.
- Samsung https://semiconductor.samsung.com/dram/ddr/ddr4/ was readable but its marketing-level bank-count description was not generalized to every DDR4 organization. S17 provides explicit x8/x16 distinctions.

### Retrieval limits and exclusions in checkpoint 012

| Route | Observed result / treatment |
|---|---|
| Google/Bing/DuckDuckGo public search pages | JavaScript-only response, unrelated results or challenge; no search snippets promoted to evidence |
| https://media-www.micron.com/-/media/client/global/documents/products/data-sheet/dram/ddr4/8gb_ddr4_sdram.pdf | Tunnel HTTP 403; no document obtained |
| https://www.micron.com/content/dam/micron/global/public/products/data-sheet/dram/ddr4/8gb_ddr4_sdram.pdf | HTTP 200 but 233-byte rejection text, not a PDF |
| https://www.issi.com/US/product-dram-ddr4.shtml | Small response with no usable datasheet links; no technical claims used |
| https://www.alliancememory.com/ddr4/ | Redirected to a PNG attachment, not a datasheet; followed the homepage catalog instead |
| https://www.amd.com/en/products/apu/amd-ryzen-3-3250u | Redirected to general AMD homepage; not exact product evidence |
| https://www.amd.com/en/developer/zen-software-studio.html and https://www.amd.com/en/developer/resources.html | Retrieved HTML did not yield an applicable architecture-manual link in inspected anchors |
| https://en.wikichip.org/wiki/amd/microarchitectures/zen ; https://en.wikichip.org/wiki/amd/ryzen_3/3250u ; WikiChip parse API for that page | HTTP 503; no architecture facts extracted |
| https://www.cpu-world.com/CPUs/Zen/AMD-Ryzen%203%20Mobile%203250U.html | HTTP 403; no facts extracted |
| https://www.notebookcheck.net/AMD-Ryzen-3-3250U-Laptop-Processor-Benchmarks-and-Specs.446025.0.html | Candidate returned 404; not evidence |
| https://www.anandtech.com/show/10578/amd-zen-microarchitecture-dual-schedulers-micro-op-cache-memory-hierarchy-revealed | Redirected to a challenge page; no article content obtained |
| https://old.hotchips.org/wp-content/uploads/hc_archives/hc28/HC28.23-Tuesday-Epub/HC28.23.90-High-Perform-Epub/HC28.23.911-Zen-AMD-MikeClark-v2.pdf | Candidate returned HTTP 406; no slides obtained |

Failures do not prove document absence. Do not repeat these candidate paths as substantive progress. Manufacturer-linked Toshiba and Alliance documents supply the new technical findings; AMD's page and the educational reference have narrower stated scopes.

## Sources reviewed for checkpoint 013

Reviewed 2026-12-24 (workspace UTC). AMD's public document search returned ZIP packages for publications 55723 and 55772-A1. The references below identify the PDFs inside the packages.

| ID | Source | Sections used | Scope |
|---|---|---|---|
| S20 | AMD [Software Optimization Guide for AMD Family 17h Processors](https://docs.amd.com/v/u/en-US/55723_3.01_PUB), 55723 rev 3.01, February 2021 | pp. 9, 11, 16 and §§2.3–2.4, 2.6–2.7, 2.9–2.12, 2.14 | Execution example. The diagram names Models 00h–0Fh |
| S21 | AMD [Processor Programming Reference for Family 17h Model 20h Revision A1](https://docs.amd.com/v/u/en-US/55772-A1-PUB_3.08), 55772-A1 rev 3.08, April 14, 2021 | pp. 32–33, §§2.1.4, 2.1.8, chapter 7, CPUID 1h, 80000005h, 80000006h and 8000001Eh | Comparison only after S74. Exact laptop stepping unknown |
| S22 | libcpuid [AMD recognition table](https://github.com/anrieff/libcpuid/blob/7ac123e3c13013ff6cd2d8c4ec1881177d71357f/libcpuid/recog_amd.c#L327) and [field order](https://github.com/anrieff/libcpuid/blob/7ac123e3c13013ff6cd2d8c4ec1881177d71357f/libcpuid/libcpuid_util.h#L44) | Ryzen 3 Dali pattern and family/model columns | Independent software classification, no unit measurement |
| S23 | Texas Instruments [PCIe Link Training Overview](https://www.ti.com/lit/an/snla415/snla415.pdf), SNLA415, August 2022 | §§3–5 | Generic link establishment |
| S24 | Texas Instruments [Semiconductor and IC Package Thermal Metrics](https://www.ti.com/lit/an/spra953d/spra953d.pdf), SPRA953D, March 2024 | §1 pp. 1–2 | Steady-state test conditions and limits |
| S25 | Computation Structures [CMOS](https://computationstructures.org/notes/cmos/notes.html) | CMOS inverter and parasitic capacitance discussion | Ideal logic example |

## Checkpoint 014 sources

Reviewed 2026-12-24 UTC. Additional review of S16 covers p. 1 (NCQ), pp. 9–10 (connector and supply) and pp. 11–12 (ATA opcodes).

| ID | Reference | Evidence used and limits |
|---|---|---|
| S26 | Lee et al., [Tiered-Latency DRAM](https://people.inf.ethz.ch/omutlu/pub/tldram_hpca13.pdf), HPCA 2013 | §2, figs. 3–6 on conventional cells, activation, restoration and precharge. No proposed architecture assumed |
| S27 | Linux kernel [EDAC documentation](https://docs.kernel.org/driver-api/edac.html) | Chip-select row, single-ranked and double-ranked stick definitions. General terminology |
| S28 | Kingston [KVR24S17S8/8](https://www.kingston.com/datasheets/KVR24S17S8_8.pdf) | p. 1 description, SPD profile and organization of one example |
| S29 | Kingston [KVR24S17D8/16](https://www.kingston.com/datasheets/KVR24S17D8_16.pdf) | p. 1 description, SPD profile and organization of a second example |
| S30 | Arpaci-Dusseau and Arpaci-Dusseau, Operating Systems: Three Easy Pieces, [Hard Disk Drives](https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf) | §§37.1–37.4, generic geometry and timing |
| S31 | Same authors, [Flash-based SSDs](https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf) | §§44.1–44.10, NAND operations and example translation policies |
| S32 | Kingston [NVMe versus SATA](https://www.kingston.com/en/blog/pc-performance/nvme-vs-sata) | Local PCIe NVMe, queues and form factors. Laptop compatibility comes from S01 |
| S33 | Intel [Serial ATA AHCI 1.3.1](https://www.intel.com/content/dam/www/public/us/en/documents/technical-specifications/serial-ata-ahci-spec-rev1-3-1.pdf) | §§3.3.13–14, 4.2, 5.5, 5.6.2.1, 5.6.2.3 and 5.6.4, controller structures and transfers. AHCI mode unconfirmed |
| S34 | Linux v6.12 [libata-sata.c](https://github.com/torvalds/linux/blob/v6.12/drivers/ata/libata-sata.c#L151-L181) | ata_tf_to_fis field mapping. Software example only |
| S35 | LiteSATA [link.py](https://github.com/enjoy-digital/litesata/blob/238b95db5fad5a6542b44d18061588545dd40536/litesata/core/link.py#L586-L750) | Transmit and receive state machines. Illustrates framing and CRC response, independent of the laptop |

## Checkpoint 015 sources

Reviewed 2026-12-24 UTC. S11 was also reviewed in §§2–3 and 5 for inductor ripple and feedback.

| ID | Reference | Evidence used and limits |
|---|---|---|
| S36 | Xillybus, PCI Express TLP primer [part 1](https://xillybus.com/tutorials/pci-express-tlp-pcie-primer-tutorial-guide-1) and [part 2](https://xillybus.com/tutorials/pci-express-tlp-pcie-primer-tutorial-guide-2) | Memory read, write and completion examples, ordering and split completions. Engineering tutorial |
| S37 | SPDK, [Submitting I/O to an NVMe Device](https://spdk.io/doc/nvme_spec.html) | Host-memory queues, command and completion sizes, doorbells, buffer mapping and polling |
| S38 | Linux v6.12 [NVMe PCI driver](https://github.com/torvalds/linux/blob/v6.12/drivers/nvme/host/pci.c#L989-L1085) | Completion phase, DMA barrier, queue wrap and head doorbell. Software example |
| S39 | Linux [USB Host Side API](https://docs.kernel.org/driver-api/usb/usb.html) | Introduction and host-side API model, host/hub tree and device hierarchy |
| S40 | Microsoft Learn [USB control transfer](https://learn.microsoft.com/en-us/windows-hardware/drivers/usbcon/usb-control-transfer) | About the default endpoint, bidirectional endpoint zero |
| S41 | Beyond Logic, USB in a NutShell [chapter 6](https://www.beyondlogic.org/usbnutshell/usb6.shtml) | Standard device requests for addressing, descriptors and configuration |
| S42 | Beyond Logic, USB in a NutShell [chapter 4](https://www.beyondlogic.org/usbnutshell/usb4.shtml) | Control, interrupt, bulk and isochronous transfers. Classic USB examples only |
| S43 | Texas Instruments [bq24780S](https://www.ti.com/lit/ds/symlink/bq24780s.pdf), SLUSC27C | §§7.1–7.4, input protection, power selection, charge control, current monitoring, optional hybrid mode |
| S44 | Texas Instruments [BQ24610 and BQ24617](https://www.ti.com/lit/ds/symlink/bq24610.pdf), SLUS892D | §5 p. 3 and fig. 14 p. 15, charge profile and termination |
| S45 | Texas Instruments [BQ40Z50-R2](https://www.ti.com/lit/ds/symlink/bq40z50-r2.pdf), SLUSCS4C | pp. 1, 3, pack measurements, capacity estimation, protection and SMBus reporting |
| S46 | [System Management Bus Specification 3.2](https://www.smbus.org/specs/SMBus_3_2_20220112.pdf), 12 January 2022 | Fig. 3, §4.2.2 and table 2, pull-ups and clock-low timeout |

S43–S45 illustrate distinct design choices. None identifies the E41-55 charger, pack electronics or firmware.

## Checkpoint 016 sources

Reviewed 2026-12-24 UTC. Rechecked S01 pp. 3–5 and S02 printed pp. 29, 39–41, 43–44 and 48–52. S02 p. 29 describes silicone grease. Pages 40–41 use CMOS and RTC for the same battery procedure. The following sources explain general mechanisms.

| ID | Source | Scope |
|---|---|---|
| S47 | Intel [How to Apply Thermal Paste](https://www.intel.com/content/www/us/en/gaming/resources/how-to-apply-thermal-paste.html) | Microscopic contact gaps only. Desktop application instructions excluded |
| S48 | Celsia [Heat Pipe Technology](https://www.celsiainc.com/technology/heat-pipe/) | Working fluid, wick and two-phase heat transfer to cooling fins |
| S49 | Linux [PWM fan driver](https://docs.kernel.org/hwmon/pwm-fan.html) | Example control output and tachometer feedback |
| S50 | Cisco [What Is Wi-Fi?](https://www.cisco.com/c/en/us/products/wireless/what-is-wifi.html) | Wireless access point and router roles |
| S51 | Intel [Multiple-Input Multiple-Output](https://www.intel.com/content/www/us/en/support/articles/000005714/wireless/legacy-intel-wireless-products.html) | Multiple signal paths, streams and diversity. Legacy speed examples excluded |
| S52 | Explain That Stuff [LCDs](https://www.explainthatstuff.com/lcdtv.html) | Liquid crystals, polarized light and colored pixels |
| S53 | Texas Instruments [TLV320AIC3100](https://www.ti.com/product/TLV320AIC3100) | Audio DAC and speaker driver example only. Lenovo lists a different codec |
| S54 | Explain That Stuff [Loudspeakers](https://www.explainthatstuff.com/loudspeakers.html) | Voice coil, magnet and diaphragm |
| S55 | QMK [How a Keyboard Matrix Works](https://docs.qmk.fm/how_a_matrix_works) | Scanning rows and columns. No firmware attribution |
| S56 | Espressif [Touch Sensor](https://docs.espressif.com/projects/esp-idf/en/v4.4.8/esp32/api-reference/peripherals/touch_pad.html) | Electrode and capacitance principle only |
| S57 | Microsoft [Windows Precision Touchpad collection](https://learn.microsoft.com/en-us/windows-hardware/design/component-guidelines/touchpad-windows-precision-touchpad-collection) | Contact ID, X and Y report fields. Certification unknown |
| S58 | Linux [Real Time Clock drivers](https://docs.kernel.org/admin-guide/rtc.html) | Battery-backed wall clock concept. No OS driver attribution |

## Checkpoint 017 sources

Reviewed 2026-12-24 UTC. The [PSREF detail page](https://psref.lenovo.com/Detail/Lenovo/Lenovo_E41_55?M=82FJ00A0IH) loads a web application. Its public single-model PDF export returned a two-page document with the exact MTM on both pages. The export replaces earlier unsuccessful lookups for sales specifications. The parts lookup did not provide a unit-specific build list. No serial number was used.

| ID | Source | Use and scope |
|---|---|---|
| S59 | Lenovo [E41-55 82FJ00A0IH PSREF export](https://psref.lenovo.com/api/model/pdfexport/singleModel?model_code=82FJ00A0IH&country_code=IN) | pp. 1–2, model announcement 2021-11-19. Exact SKU sales configuration, no serial-specific FRUs |
| S60 | Lenovo [E41–50 and E41–55 User Guide](https://download.lenovo.com/consumer/mobiles_pub/e41_55_ug_en.pdf), first edition December 2020 | Printed pp. 3, 5, 9, 13–14, 24 and 52. MT 82FJ covered, shared guide |
| S61 | Microsoft [Event ID 41](https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/event-id-41-restart) | Unexpected shutdown, bugcheck and missing error data |
| S62 | Microsoft [WHEA error records](https://learn.microsoft.com/en-us/windows-hardware/drivers/whea/error-records) | Platform memory and PCI Express record sections |
| S63 | [Memtest86+](https://memtest.org/) | Troubleshooting RAM Errors, limits of module attribution |
| S64 | Microsoft [Disk errors and data corruption](https://learn.microsoft.com/en-us/troubleshoot/windows-server/backup-and-storage/troubleshoot-data-corruption-and-disk-errors) | Windows Server Storport events 129 and 153 as examples only |
| S65 | Microsoft [Powercfg options](https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options) | /batteryreport for battery data and /a for available sleep states |
| S66 | Microsoft [Analyze the wireless network report](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/analyze-the-wireless-network-report) | Adapter details, session results and disconnect reasons |

S59 retrieved PDF SHA-256 was `a771ea8b921b38a2c11959da0175391424373f5b5b0fe9bb804e013c9c2dc210`. A regenerated export can differ. Recheck the model heading and table fields. S02 pp. 21–23 and 27 were also reviewed for fault recurrence, charging and port labels.

## Checkpoint 018 sources

Reviewed 2026-12-24 UTC. Rechecked S04 for PC startup phases and reviewed S02 pp. 47–48 and S60 p. 17 for system-board connections and UEFI startup. The hardware and software examples below do not identify Lenovo's installed chips or code.

| ID | Source | Evidence and limits |
|---|---|---|
| S67 | Microsoft [Win32_BaseBoard](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-baseboard) | Product property mapping to SMBIOS Type 2. No FRU cross-reference |
| S68 | [flashrom README](https://www.flashrom.org/) | Introduction and supported interfaces. BIOS/EFI images can reside on flash. No tool use on the laptop |
| S69 | Microchip [SST26VF064B](https://www.microchip.com/en-us/product/sst26vf064b) | Product features, serial interfaces, page-program and erase sizes. Example device |
| S70 | Microchip [MEC1723](https://www.microchip.com/en-us/product/mec1723) | Product overview, embedded controller with firmware loaded from shared SPI flash. Example only |
| S71 | Chromium OS [Embedded Controller](https://chromium.googlesource.com/chromiumos/platform/ec/+/HEAD/README.md) | Introduction, legacy implementation. Example software roles only |
| S72 | Linux v6.12 [ACPI EC driver](https://raw.githubusercontent.com/torvalds/linux/v6.12/drivers/acpi/ec.c) | Event timing comments and acpi_ec_submit_query, lines 46–83 and 1190–1255. Illustrative query handling |
| S73 | Microsoft [UEFI requirements for Windows platforms](https://learn.microsoft.com/en-us/windows-hardware/drivers/bringup/uefi-requirements-that-apply-to-all-windows-platforms) | EFI boot services, image services and runtime variable services. No actual firmware configuration inferred |

## Checkpoint 019 sources

Reviewed 2026-12-24 UTC. S74 is a convenience sample of public submissions matching LENOVO 82FJ, LENOVO LNVNB161216 and Ryzen 3 3250U. Runs can repeat the same hardware. These records neither identify the owner nor establish a full MTM match. Only system and processor fields are used.

| ID | Source | Scope |
|---|---|---|
| S74 | Geekbench 6 [7561346](https://browser.geekbench.com/v6/cpu/7561346), [7561246](https://browser.geekbench.com/v6/cpu/7561246), [7548763](https://browser.geekbench.com/v6/cpu/7548763), [7546876](https://browser.geekbench.com/v6/cpu/7546876), [7532680](https://browser.geekbench.com/v6/cpu/7532680), [7519368](https://browser.geekbench.com/v6/cpu/7519368), [2391153](https://browser.geekbench.com/v6/cpu/2391153), [2374527](https://browser.geekbench.com/v6/cpu/2374527), [2352743](https://browser.geekbench.com/v6/cpu/2352743), [2335325](https://browser.geekbench.com/v6/cpu/2335325) | CPU identifier, cache sizes and topology on comparable systems |
| S75 | Geekbench 5 [19477876](https://browser.geekbench.com/v5/cpu/19477876) and libcpuid [Ryzen 3 matching rule](https://github.com/anrieff/libcpuid/blob/7ac123e3c13013ff6cd2d8c4ec1881177d71357f/libcpuid/recog_amd.c#L343) | Earlier cache example without signature. Compare classification with S22 line 327 |
| S76 | Microsoft [Win32_PhysicalMemory](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-physicalmemory) | Capacity, locator, configured speed, part number and Attributes rank field |
| S77 | Microsoft [WmiMonitorID](https://learn.microsoft.com/en-us/windows/win32/wmicoreprov/wmimonitorid) | Active flag, manufacturer and product code arrays |
| S78 | Microsoft [Win32_NetworkAdapter](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-networkadapter) | PhysicalAdapter and Name |
| S79 | Microsoft [Win32_Battery](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-battery) | Name and capacity fields where supported |
| S80 | Microsoft [Win32_DiskDrive](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-diskdrive) | Model, firmware revision, size and index |
| S81 | Microsoft [MSFT_PhysicalDisk](https://learn.microsoft.com/en-us/windows-hardware/drivers/storage/msft-physicaldisk) | Storage provider bus, media and health fields |

## Checkpoint 020 sources

U07 is the owner-supplied [Windows field summary](DEVICE_RESULTS.md) from the [device check](DEVICE_CHECK.md). Reviewed 2026-12-24 UTC using S65, S67 and S76–S81. S80's Size description documents geometry-based calculation. No raw terminal transcript is published.

| ID | Reference | Scope |
|---|---|---|
| S82 | [Memory.NET Samsung M471A1K43EB1-CWE listing](https://memory.net/product/m471a1k43eb1-cwe-samsung-1x-8gb-ddr4-3200-sodimm-pc4-25600s-single-rank-x8-module/) | Secondary part listing for 8 GB DDR4-3200 1Rx8. Samsung's generic DDR landing page did not verify the exact SKU |
| S83 | [systemd hardware database](https://github.com/systemd/systemd/blob/main/hwdb.d/20-acpi-vendor.hwdb) | CMN vendor prefix maps to Chimei Innolux Corporation. No product-specific mapping claimed |

## Checkpoint 021 sources

U08 is the owner-supplied LaptopCheck-20261224-143941.txt summary reviewed 2026-12-24 UTC. See [selected results and recalculations](DEVICE_RESULTS.md#laptopcheck-follow-up-u08). The raw attachment is excluded. Interpret with S65, S67, S76 and S84.

| ID | Source | Scope |
|---|---|---|
| S84 | Microsoft [Win32_PhysicalMemoryArray](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-physicalmemoryarray) | MemoryDevices, Location, Use and deprecated MaxCapacity mapping to SMBIOS Type 16. No model-specific validation |

## Checkpoint 022 sources

U09 covers six owner-supplied CPU-Z 3.02.1 x64 screenshots reviewed 2026-12-25 UTC. [Selected readings and calculations](CPU_Z_RESULTS.md) cover CPU including cache, Mainboard, Memory, SPD slots 1 and 2, and Graphics. Compare with U07–U08, S03 and S82. Serial numbers and screenshots are excluded.
