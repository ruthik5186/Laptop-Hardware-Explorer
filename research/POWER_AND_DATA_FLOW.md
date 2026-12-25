# Conceptual power and data-flow maps — Checkpoint 018

**All three diagrams are Engineering inference (C01–C03).** They organize verified capabilities and general documentation into teaching maps. Arrows are functional relationships, not traced PCB nets, physical placement, timing or a schematic. No unknown signal is silently promoted to a verified connection.

## C01: processor, memory and storage roles

Sources: S01 pp2–3/P02–P04; S03/A01–A06; D02–D05 and [U07](DEVICE_RESULTS.md). Layout below is conceptual. The identified HDD model is D05; SATA is the platform interface, and its manufacturer model-specific ratings are now verified in S14–S16 (checkpoint 012).

```mermaid
flowchart LR
    CPU["CPU: 2 cores / 4 threads"] <--> CACHE["Cache totals: L1 192 KB / L2 1 MB / L3 4 MB"]
    CACHE <--> MEM["DDR4 memory-controller capability"]
    MEM <--> RAM["Observed RAM: 2 × 8 GiB, dual-channel DDR4-2400 (U09)"]
    CPU <--> IO["Platform I/O functions: internal topology unknown"]
    IO -.->|"SATA platform path; routing unknown"| HDD["Observed drive: MQ04ABF100"]
    IO -.->|"PCIe platform capability"| SLOT["M.2 2242 SSD support; installation not established"]
```

The grouped cache box is not a claim about per-core organization, inclusivity or internal interconnect. The I/O box does not assert a separate chipset. No PCIe lane allocation, direct CPU-to-HDD wire or installed SSD is implied. Integrated Radeon capability is established by A06; its memory-sharing implementation is not detailed here because the required architecture evidence remains incomplete.

## C02: energy source and power-management functions

Sources: D07/D08, S01/P08–P09, S11/N08–N09. The only numeric electrical rating shown belongs to the observed adapter label. Internal paths remain unknown.

```mermaid
flowchart LR
    AD["Observed adapter: 20 V / 2.25 A, 45 W label"] -.-> MG["Input protection, source selection and charging functions: implementation unknown"]
    BAT["Observed battery assembly: model/rating unknown"] -.-> MG
    MG -.-> REG["Board regulation/distribution: ICs, rails and sequence unknown"]
    REG -.-> LOAD["System loads: processor, memory, storage and other assemblies"]
```

The [charging example](BOARD_POWER_AND_CHARGING.md) illustrates how source selection, protection and regulation interact. This is a functional grouping, not a series connection or verified charging direction. The battery charge/discharge circuit cannot be reconstructed from its presence in a photograph. A separate generic buck lesson is justified by S11, but its example topology is not assigned to this board. Adapter rating, CPU TDP, battery energy and measured consumption are different quantities; current measurements are absent.

## C03: Windows UEFI startup baseline

Sources: S04, S60 p. 17, S73 and [firmware review](MOTHERBOARD_AND_FIRMWARE.md) B01–B06; observed UEFI D06 and owner-reported Windows 10 D09. The mapping to this laptop is inference, not a recorded boot trace.

```mermaid
flowchart LR
    F["Firmware initialization / POST"] --> BM["Windows Boot Manager: bootmgfw.efi"]
    BM --> OL["Windows OS loader: winload.efi"]
    OL --> K["Kernel: ntoskrnl.exe and boot-start drivers"]
```

Actual firmware internals, BCD entries, partition map, enabled devices and stage durations are unknown. ACPI table handoff (N06) and sleep/hibernate semantics (N07) provide related lessons but do not identify specific regulator or embedded-controller actions.

## Evidence required for greater fidelity

- The [CPU comparison](RYZEN_3250U_ARCHITECTURE.md) gives a candidate model. U07 reports Model 18h, so keep Model 20h internals separate.
- RAM SPD/channel information before drawing populated channels or claiming per-channel bandwidth.
- Use the now-verified HDD model ratings S14–S16; follow the [SATA read example](STORAGE_PATHS.md) for command and data flow. The [PCIe and NVMe walkthrough](PCIE_NVME_USB.md) covers a possible expansion path. Physical routing remains unknown.
- Correct PCB/FRU and chip identities plus reliable circuit documentation before adding rail names, enable order, bus addresses or PCB trace highlights.
- Owner review of these limitations before accepting a bounded conceptual model for later implementation.
