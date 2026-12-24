# Protocol and power foundations — Checkpoint 011

This research adds general explanations for future beginner/engineering lessons. It does **not** establish the E41-55 board's wiring, bus devices, addresses, voltage rails or timings. Source IDs resolve in [SOURCE_REGISTER.md](SOURCE_REGISTER.md); claim IDs N01–N11 resolve in the current evidence register. All device-specific applications below are explicitly unknown or engineering inference.

## I²C: shared clock and data

**Beginner explanation:** a controller addresses a participant on a shared conversation line, sends or receives a byte, and checks whether the receiver acknowledged it. This is an analogy, not a description of a particular laptop component.

**Engineering baseline — N01/N02, S05:** SDA carries data and SCL carries the clock. In the bidirectional modes described in §3.1.1, pull-ups or current sources bring released lines high; open-drain/open-collector outputs can pull them low. NXP documents a limited exception: a single controller may use push-pull SCL when no target stretches the clock. Do not generalize these electrical rules to Ultra Fast-mode.

During ordinary bit transfer SDA is stable while SCL is high. START and STOP are special SDA transitions while SCL is high (§§3.1.3–4). A byte is eight bits, followed by a ninth acknowledge clock. A low acknowledgement is ACK; a released/high response is NACK (§§3.1.5–6). A NACK is not automatically a broken component: the specification also uses it when a controller-receiver ends a read. The common address phase includes a target address and read/write direction (§3.1.10).

**Teaching scope:** animate START → address/direction → ACK → data → ACK/NACK → STOP. No real address, voltage, frequency, resistance or board location should be attached without device-specific evidence.

## SMBus: defined management transactions

**Beginner explanation:** SMBus provides standard request formats for small management exchanges rather than a stream of bulk storage data.

**Engineering baseline — N04, S07:** the kernel overview documents operations including Receive Byte, Read Byte, Read Word and Block Read/Write. “Receive Byte” and “Read Byte” are distinct: the latter includes a command byte, often selecting a register. A read-byte sequence uses a write/address-command phase followed by a repeated START and a read phase. Software must check adapter support for the transaction it uses.

SMBus and I²C overlap, but that is not permission to treat all devices as interchangeable. Electrical levels, timing and device behavior still require their applicable specifications. This source establishes a transaction overview, not a complete SMBus electrical specification.

**Laptop limit:** no battery controller address, SPD EEPROM identity or physical SMBus route has been verified. Do not label a battery or RAM socket with an invented management address.

## SPI: selected device, clock and shifted data

**Beginner explanation:** the controller selects one participant, supplies a rhythm, and shifts data into and out of it.

**Engineering baseline — N03, S06:** the common four-signal arrangement uses SCK, MOSI, MISO and chip select. Transfers can exchange input and output bits together; some devices use only one direction or alternate directions. CPOL sets idle clock polarity; CPHA selects the sampling edge, producing four modes. The target datasheet determines the permitted mode and command interpretation. Chip select is usually active low; do not assume all parts are identical.

The Linux overview notes that some PCs store BIOS code in SPI flash. That is a general example, **not identification of this laptop's flash**. Chip marking, package, voltage, capacity, controller and wiring remain unknown. No firmware modification or probing procedure is part of this research.

## USB: configuration, interface and endpoint

**Beginner explanation:** one USB device can present several functions, each with channels for control or data.

**Engineering baseline — N05, S08:** devices expose configurations; a configuration groups interfaces, and interface settings define endpoints used for transfers. One configuration is active at a time. The default endpoint supports control transfers. Interfaces can have alternate settings, so a physical connector is not the same thing as a software endpoint.

**Laptop connection:** S01 establishes the platform's USB port offerings, including data-only USB-C. S08 explains the logical device model; it does not establish the laptop's internal hub layout, device descriptors, negotiated speed, USB-C charging or video support. Detailed host scheduling and electrical signaling remain separate research work.

## ACPI and sleep are distinct from physical power wiring

**Beginner explanation:** firmware supplies descriptions that let the operating system understand platform resources and power-management behavior.

**Engineering baseline — N06, S09:** ACPI has a table-passing mechanism. The Root System Description Pointer (RSDP) locates the RSDT/XSDT; those reference further description tables. This is a firmware/OS interface, not another copper communication bus like I²C. S09 includes ARM/SoC-specific guidance; those details are not imported into this AMD laptop's inventory.

**Sleep baseline — N07, S10:** S3 retains system memory while CPU/cache context is lost. S4 preserves OS context in a hibernate file and restores it during resumption. Sleep support and exact powered components vary by platform. These descriptions do not establish that the laptop supports every S-state or Modern Standby. Its supported modes and ACPI contents have not been collected.

**Teaching scope:** distinguish cold boot, sleep resume and hibernate resume. Do not turn the generic Windows boot sequence B01–B04 into an exact regulator-enable timeline.

## Buck-converter components: a bounded power lesson

**Beginner explanation:** a switching regulator uses a controlled switch and energy-storage/filtering components to supply a different DC output. This is a generic educational example, not the laptop's traced circuit.

**Engineering baseline — N08/N09, S11:** Figure 1-1 shows a switch, inductor, rectifier diode, input capacitor and output capacitor. In a synchronous converter, a second switch replaces the diode. The application note concerns an integrated-switch buck converter in continuous conduction; it is not a universal model for every laptop regulator.

Section 6 explains that the input capacitor helps stabilize the input against switching peak-current demand. Section 7 relates output capacitance and ESR to output ripple, and discusses transient response. Its quantitative design depends on input range, desired output, maximum current and the actual IC datasheet (§1.1). Those parameters are missing for this motherboard.

**Do not infer:** a particular TI chip is installed; a pictured inductor serves the CPU; the battery connects directly to the adapter; the adapter's 20 V is a CPU voltage; or TDP equals adapter draw. Charger topology, protection paths, MOSFET parts, inductance/capacitance values, rails and sequencing remain unknown.

## Storage and PCI software layers: illustrative Linux examples

**N10, S12:** libATA is a Linux library supporting ATA host controllers and devices, including translation between SCSI and ATA command representations. Its high-level taskfile hooks illustrate separation between preparing a transfer and activating it: preparation occurs after DMA mapping and commonly sets up scatter/gather information, then command issue activates the prepared command. A software SCSI representation therefore does not itself prove a physical SCSI cable or drive interface.

**N11, S13:** the Linux PCI subsystem discovers devices and notifies matching drivers. Driver initialization includes enabling a device, obtaining its I/O or memory-mapped resources, setting DMA constraints and registering interrupt handling. This is an example of how software discovers and operates hardware, rather than a claim that a CPU manually copies every transfer byte.

**Applicability:** the owner reports Windows 10. These sources explain an explicitly labelled Linux software example; they do not identify Windows drivers, the E41-55 storage controller, negotiated SATA speed, NCQ support, DMA behavior of a particular request, or PCIe topology. S12 also contains historical sections: its older NCQ/queue-depth remarks are not imported as current facts. Detailed SATA framing and PCIe lane/link/transaction semantics remain open.

## What this closes, and what it does not

Initial, cited conceptual baselines now exist for I²C, SMBus, SPI, USB structure, ACPI tables, S3/S4 semantics a buck power stage, and illustrative ATA/PCI software layers. This is substantive research progress. It does not complete CPU microarchitecture, DDR4 internals/timings, HDD mechanics, PCIe/SATA transactions, thermal behavior, semiconductor fundamentals, component diagnostics or the installed-board investigation. Those remain explicit checklist items.


## Later research update — Checkpoint 012

[Toshiba model specifications](TOSHIBA_MQ04ABF100.md) now resolve the prior exact-drive datasheet gap. [DDR4 foundations](DDR4_FOUNDATIONS.md) add commands, banks, refresh and timing using example chips. [CPU baseline](CPU_ARCHITECTURE_BASELINE.md) adds a general execution/ISA lesson; exact Dali microarchitecture remains incomplete. The checkpoint-011 completion assessment above is historical.

## From reset to a working PCIe link (N12)

A PCIe root complex connects the processor and memory system to endpoints such as a PCIe SSD. A link can group several lanes. In the simplified startup sequence in S23 §§3–5, after reset release the transmitter detects a receiver, then the two ends exchange training sequences during polling. Configuration establishes lane numbering and link width and compensates for differences in arrival time across lanes. In the normal L0 state the devices can exchange packets.

This explains why an advertised PCIe generation alone cannot tell us how many lanes an endpoint uses. Training establishes communication. Software discovery then identifies devices and their resources (N11). A working link by itself tells us nothing about whether a filesystem is readable. The observed Toshiba HDD uses SATA, so this PCIe example applies to the platform's expansion possibilities. Actual wiring, negotiated speed and width remain unknown.

## Switching a bit and removing heat (N13–N14)

In the ideal CMOS inverter (S25), a low input turns on a p-channel transistor that pulls the output toward the supply. A high input turns on an n-channel transistor that pulls the output toward ground. Charging and discharging the capacitance on the output takes time through a finite resistance. This is one reason real gates have a propagation delay. This example does not identify a motherboard transistor or reproduce a processor circuit.

Heat can travel from silicon through the package and thermal interface to a heatsink and then into moving air. Some also flows through the board. A fan changes airflow, so the same heat input can give a different steady temperature. In S24 §1, junction-to-ambient thermal resistance equals the steady junction temperature rise above ambient divided by dissipated power, in °C/W. It depends on the test board and airflow.

For example, a 30 °C rise at 10 W gives 3 °C/W for that hypothetical setup. Applying it to the 3250U's 15 W default TDP would require both comparable cooling conditions and evidence of actual dissipation. Neither is available. The 95 °C junction limit (A04) is a manufacturer rating. A warm case or audible fan alone cannot establish a fault or a junction temperature.
