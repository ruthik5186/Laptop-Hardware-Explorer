# E41-55 motherboard and firmware review

**What the evidence identifies.** The laptop label supplies the machine model, Windows reports a baseboard product string, and Lenovo's service manual shows replaceable assemblies. None supplies an electrical schematic. The following review covers [project brief](../PROJECT_BRIEF.md) §4D and the firmware portion of §4F. Claim IDs resolve in the [evidence table](EVIDENCE_TABLE.md) and citations in the [source register](SOURCE_REGISTER.md).

## Board identity and connections (H06–H07)

D06 records **LNVNB161216**, UEFI mode, **FECN18WW V1.03** dated 14 January 2021 and **EC 1.18**. Microsoft maps the baseboard Product property to SMBIOS Type 2 Product (S67). A firmware-reported product string alone cannot distinguish a Lenovo service part number (FRU) from a printed circuit board revision. Those identifiers need their own evidence.

| Function | Supported interpretation | Boundary on this laptop |
|---|---|---|
| Processor and graphics | S59 p. 2 lists an AMD system on chip and integrated Radeon. S03 specifies the 3250U's FP5 package | No pin map, placement drawing or replacement procedure inferred |
| Power conversion | S02 pp. 47–48 shows the DC-in cable. A charger can select sources and local regulators can feed loads through switched MOSFETs, inductors and capacitors (N23–N26) | The 20 V adapter label and 5 V HDD connector constrain different endpoints. They do not identify intervening regulators |
| Memory | S01 p. 3 and D08 support two SO-DIMM sockets. A controller selects a rank and sends bank, row and column commands (M01–M09) | [U09](CPU_Z_RESULTS.md) confirms both channels active. Trace routing, termination, address interleaving policy, complete SPD contents and actual supply values remain unknown |
| Storage | D05 and T11–T12 establish a SATA model with distinct transmit and receive pairs. S01 p. 3 lists a separate 2242 PCIe expansion path | Controller mode, connector population, negotiated rates and 2280 mounting remain open |
| Internal cables | S02 pp. 40, 43–44 and 48 identifies fan, WLAN antenna leads, speakers, keyboard, LCD, touchpad and DC-in connections | Connector names do not specify pinouts or buses. S02 p. 48 also mentions a fingerprint cable, while S59 p. 2 lists no reader for this SKU |
| External ports | S02 p. 27 and S01 p. 5 document dedicated power, Ethernet, HDMI, USB-A, USB-C and audio | See the [USB-C direction review](FACTORY_AND_CONFLICTS.md). No board net or USB-C laptop charging inferred |

See [power conversion](BOARD_POWER_AND_CHARGING.md), [memory timing](DDR4_FOUNDATIONS.md) and [storage requests](STORAGE_PATHS.md) for the underlying mechanisms.

## Firmware storage and the embedded controller

**Firmware image versus storage (H08).** Firmware is code. A nonvolatile flash device can retain that code without main power. SPI is one possible way to access the device (S06, S68). A controller selects the flash, clocks a command and address, then reads the requested bytes. Reading, programming and erasing have different purposes. Microchip's SST26VF064B example supports programming 256-byte pages and erasing 4 KiB sectors among other sizes (S69). A 4 KiB sector thus spans 16 such pages. Those sizes illustrate why a read and a rewrite have different granularity constraints. The Lenovo chip, bus, layout and firmware image size remain unknown.

**Controller roles (H09).** An embedded controller (EC) is a small computer that can run its own firmware. For example, Chromium's legacy EC software has modules for power sequencing, keyboard control, thermal management and charging (S71). These functions can interact with separate circuits. A controller might request a charging limit while the charger regulates current. The version string alone cannot assign these responsibilities to Lenovo's EC.

Microchip's MEC1723 notebook example can load firmware from shared SPI flash (S70). Consequently, distinct BIOS and EC versions do not establish how many flash devices exist. Neither Microchip part nor Chromium firmware is identified on the E41-55.

**How an event can reach software (H10).** In the Linux ACPI EC driver example, the EC signals a pending event. The host queries the EC, receives a value and selects the corresponding handler, which can evaluate an ACPI method named `_Qxx` for that value (S72). This illustrates the difference between a notification and the policy that responds to it. It does not identify a Lenovo event code, physical host interface, Windows driver or ACPI method. The [ACPI lesson](PROTOCOL_AND_POWER_FOUNDATIONS.md) describes how firmware tables present platform information.

## From power-on to Windows (B05–B06)

1. **Initialization and POST.** Lenovo's shared guide describes a power-on self-test, hardware initialization and startup priority (S60 p. 17). The setup screen exposes settings. POST is an early check, so passing it cannot rule out an intermittent fault.
2. **Boot selection.** UEFI firmware selects a boot option. In Microsoft's PC example the firmware starts Windows Boot Manager, `bootmgfw.efi`. Boot Manager selects the Windows loader, `winload.efi` (S04).
3. **Handoff.** The loader prepares required drivers and starts the kernel. UEFI distinguishes boot services from runtime services. The transition out of boot services uses `ExitBootServices()`. Windows also specifies runtime variable services (S73). The OS can use firmware-provided ACPI descriptions after the boot handoff.
4. **OS startup.** The kernel loads the system registry hive and boot-start drivers. Session Manager continues initialization (S04). A device problem at this stage has different possible causes from a failure before a boot option is selected.

This is a conceptual path for D06 and the Windows 10 report in D09. S59 lists FreeDOS for sale. The actual boot entries, partition map, firmware settings, Secure Boot state and timing have not been captured. [U08](DEVICE_RESULTS.md#laptopcheck-follow-up-u08) reports S3, Hibernate and Fast Startup available. Modern Standby is unavailable. A firmware TPM listed on the sales sheet cannot establish those settings. See [startup and power diagrams](POWER_AND_DATA_FLOW.md) and [diagnostic examples](HARDWARE_DIAGNOSTICS.md).
