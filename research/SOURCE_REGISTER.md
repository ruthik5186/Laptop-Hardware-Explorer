# Source register — Checkpoint 011

Research date: **2026-12-23, workspace UTC clock**. Dates here record retrieval, not the date of the owner's photographs. No raw personal photos or full proprietary manuals are redistributed. Source access can change; use the document identity and section, not a successful HTTP status alone.

## Existing sources

S01, S02 and S04 below are inherited from earlier research records, not freshly re-downloaded in checkpoint 011. S03 was re-retrieved and its relevant product fields read again. See [EVIDENCE_TABLE.md](EVIDENCE_TABLE.md) for claims and applicability.

| ID | Publisher / document | Revision and locator | URL |
|---|---|---|---|
| S01 | Lenovo, E41-55 PSREF | July 13, 2023; pp2–5; earlier retrieval recorded 2026-12-23 | https://psref.lenovo.com/syspool/Sys/PDF/Lenovo/Lenovo_E41_55/Lenovo_E41_55_Spec.pdf |
| S02 | Lenovo, E41-55 Hardware Maintenance Manual | First Edition, September 2020; p23 for MT82FJ, pp36–48 for assemblies; earlier retrieval 2026-12-23 | https://download.lenovo.com/consumer/mobiles_pub/e41_55_hmm.pdf |
| S03 | AMD, Ryzen 3 3250U Drivers and Downloads | No document revision shown; Specifications, Connectivity, Graphics Capabilities; rechecked 2026-12-23 | https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-3000-series/amd-ryzen-3-3250u.html |
| S04 | Microsoft Learn, Advanced troubleshooting for Windows boot problems | Startup phases / BIOS-UEFI component table; earlier retrieval 2026-12-23 | https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/windows-boot-issues-troubleshooting |

Device sources U01–U06 and D09 are documented in [DEVICE_EVIDENCE_AND_BOOT.md](DEVICE_EVIDENCE_AND_BOOT.md). Those are transcribed earlier observations and owner report, not public manufacturer sources.

## Newly read sources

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

## Retrieval limitations in this session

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
