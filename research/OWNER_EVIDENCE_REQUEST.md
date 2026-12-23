> Historical research note/request. For current status use [HARDWARE_INVENTORY.md](HARDWARE_INVENTORY.md), [EVIDENCE_TABLE.md](EVIDENCE_TABLE.md) and [PHASE_1_CHECKLIST.md](PHASE_1_CHECKLIST.md). Earlier 8 GB or missing-identity statements are superseded by checkpoint 006 observations; do not repeat already fulfilled evidence requests.

# Laptop evidence needed — Phase 1

Target: Lenovo E41-55 MTM 82FJ00A0IH. Start with items 1–3; no disassembly is needed.

## 1. Identity and configuration history

- Photograph the bottom model label, keeping model/MTM visible. Cover serial number, QR/barcodes and other unique identifiers.
- Tell us which operating system you use and whether RAM, storage, motherboard or battery have ever been replaced. Unknown history is acceptable.
- If available, supply a redacted invoice/configuration label showing the full MTM and factory configuration. This supports provenance but is not automatically manufacturer verification.

## 2. System information (Windows)

Press Win+R, enter msinfo32, and share only the fields System Manufacturer, System Model, System SKU, Processor, BIOS Version/Date, BIOS Mode, BaseBoard Manufacturer/Product/Version, and Installed Physical Memory. Crop out System Name, User Name and other personal details. A full system-information export is unnecessary.

Task Manager → Performance → Memory: show capacity, speed and slots used. This is a useful lead, not definitive proof of the physical slot arrangement or active channel mode.

Device Manager → Disk drives: show model names. Device Manager → Network adapters: show the physical Wi-Fi adapter name (virtual adapters are unnecessary).

If CPU-Z is already installed, Memory and SPD screenshots for each populated slot help establish module count, part numbers and channel mode. Redact module serial numbers. Do not install software solely for this step if the above information is readily available.

Optional read-only PowerShell queries, if you prefer text to screenshots:

```powershell
Get-CimInstance Win32_ComputerSystem | Select-Object Manufacturer,Model,SystemSKUNumber,TotalPhysicalMemory
Get-CimInstance Win32_Processor | Select-Object Name,NumberOfCores,NumberOfLogicalProcessors
Get-CimInstance Win32_PhysicalMemory | Select-Object DeviceLocator,Capacity,Manufacturer,PartNumber,Speed,ConfiguredClockSpeed
Get-CimInstance Win32_DiskDrive | Select-Object Model,Size,InterfaceType
Get-CimInstance Win32_BaseBoard | Select-Object Manufacturer,Product,Version
Get-CimInstance Win32_BIOS | Select-Object SMBIOSBIOSVersion,ReleaseDate
```

These commands deliberately omit serial numbers. Firmware data can be incomplete; InterfaceType may describe a software presentation rather than the physical SATA/NVMe interface. Confirm interface using the identified drive's datasheet.

For Linux, share the distribution and existing hardware-report excerpts first; equivalent targeted collection can follow. Do not send unrestricted full logs.

## 3. External photographs

- Charger label: model, output voltage/current and wattage; redact serial number.
- Left and right ports, plus front edge if a card reader is present.
- Display Settings → resolution, if readily available; this does not identify the panel manufacturer.

## 4. Existing internal photographs only

If you already have service photographs: one sharp overhead view of the full interior, readable motherboard revision/board code and FRU label, RAM labels, HDD label, battery model/rating, wireless card label, SSD connector and mounting positions. Redact serials, MAC addresses and barcodes. Preserve orientation in the overhead view.

Do not open the laptop just to answer this request. We do not need powered-board photographs, live voltage measurements or removal of cooling assemblies. Board-level identification can remain unknown pending suitable existing evidence or a qualified service visit.

## How the evidence will be used

Label + firmware SKU → exact-target corroboration. Module records → installed memory arrangement. Drive model → manufacturer datasheet and actual storage properties. Board code/photos → correct revision and component identification. Charger label → actual adapter rating. Evidence establishes the current machine, which may differ from its factory SKU.

Personal screenshots/photos will not be committed automatically. Research records should contain only necessary redacted facts, provenance and limitations. No serial number is needed in GitHub.
