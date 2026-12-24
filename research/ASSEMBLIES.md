# E41-55 assemblies and how they work

For Lenovo E41-55 **82FJ00A0IH**, the strongest interior evidence is D08, a transcription of a historical service photograph. Lenovo's platform sheet (S01) lists options. The maintenance manual (S02) identifies service assemblies and connectors. Page references use printed page numbers. The examples below explain mechanisms without assigning unseen parts to the laptop.

**Exact SKU update.** [S59 and the configuration review](FACTORY_AND_CONFLICTS.md) identify 802.11ac 2×2, a 1366 × 768 TN panel, stereo speakers and an English (India) unlit keyboard for this sales model. References below to unknown variants concern the current physical parts.

## Moving heat from the processor to the air

**Thermal interface (J01).** Even smooth-looking metal surfaces touch only at some points. Air pockets impede heat transfer. A thermal interface material fills microscopic gaps between the processor surface and the heatsink base. Lenovo specifically lists silicone grease as a consumable and describes this purpose on p. 29 of S02. S47 explains the contact principle. The manual permits grease, but D08 cannot establish the installed material, its thickness or its condition.

**Heatsink and heat pipe (J02).** D08 records a copper heat pipe and heatsink. S02 pp. 39–40 treats the heatsink as a separate service part. In a conventional heat pipe, heat at the source evaporates some working fluid. Vapor moves toward the cooler end, where it condenses and releases heat. A wick returns liquid to the hot end. Fins spread that heat over a larger surface exposed to air (S48). The photo cannot identify the fluid, wick design or internal condition.

**Fan (J03).** S02 p. 40 identifies the fan connector and D08 records the fan. Moving air across the fins replaces warmed air with cooler air. Less airflow can raise temperatures even at the same workload. A control signal and a speed measurement answer different questions. In the example in S49, pulse-width modulation controls drive and tachometer pulses give a speed estimate. The connector alone establishes neither that control scheme nor pinout, speed curve or actual RPM here.

The main heat path in this model runs from processor through interface, heatsink base and heat pipe to fins and moving air. Some heat also travels through the board (S24). Poor contact can impede heat entering the cooler even with a spinning fan. A restricted air path can limit heat leaving it even with good contact. Fan noise alone cannot distinguish these cases. See the [thermal resistance example](PROTOCOL_AND_POWER_FOUNDATIONS.md).

## Wi-Fi card and antennas (J04)

D08 records a wireless card with antenna leads. S02 p. 43 identifies main and auxiliary connections, and p. 52 places WLAN cabling in the display assembly procedure. S01 p. 5 lists M.2 2×2 802.11ac and 802.11ax options, each paired with Bluetooth 5.1.

The radio converts data into signals sent through antennas and recovers data from received signals. An access point connects clients to the local network. A router can provide a path onward to other networks (S50). The 2×2 designation describes two transmit and two receive paths. Multiple-input multiple-output (MIMO) can use different propagation paths for concurrent streams or improved reception (S51). Two leads alone cannot determine the card generation, active stream count, speed or internet availability. U07 identifies the Realtek 8822CE 802.11ac PCI-E adapter. Its physical FRU remains open.

## Display (J05)

S01 p. 4 lists two 14-inch anti-glare, non-touch twisted nematic (TN) LCDs rated at 220 nits. The HD panel has 1366 × 768 pixels and the FHD panel 1920 × 1080. S02 pp. 48 and 50–52 identifies the LCD connection, panel and cable. [U07](DEVICE_RESULTS.md) reports active display CMN14D6. The replacement part and native timing remain unverified.

In a backlit TN example, the backlight supplies illumination. An electric field changes how the liquid crystals affect polarized light. Polarizing filters turn that change into a difference in transmitted brightness. Controlling red, green and blue subpixels creates color (S52). The panel's pixel count and its brightness rating describe different properties. The listed resolutions correspond to 1,049,088 and 2,073,600 pixels respectively. Neither the HDMI output limit nor a scaled desktop identifies the internal panel, cable protocol or backlight circuit.

## Speakers (J06)

Lenovo lists the Realtek ALC3287 codec and either one 1.5 W speaker or two 1.5 W stereo speakers (S01 p. 3). The plural service heading on S02 pp. 43–44 covers the assembly and cable. It cannot select one of the two configurations.

In a typical playback path, a digital-to-analog converter produces an audio signal from samples. A power stage drives the speaker. These functions can share a chip, as illustrated by TI's unrelated codec example (S53). In a moving-coil driver, changing current interacts with a magnetic field to move a diaphragm, producing pressure waves in air (S54). The power rating alone cannot predict loudness. Exact driver construction, amplifier location and speaker count remain open.

## Keyboard and touchpad

S01 p. 4 describes a six-row keyboard with multimedia Fn keys and no backlight, plus a two-button multi-touch pad measuring 52.3 × 92 mm. S02 pp. 48–49 groups both in the upper case while identifying separate cables. The service grouping does not identify their controller or electrical interfaces.

**Keyboard (J07).** In a scanned matrix, a controller drives one column at a time and samples rows. A closed key switch connects a row and column. Repeated scans reveal press and release transitions that firmware can map to key events (S55). Six visible rows do not determine the electrical matrix dimensions. The scan direction, key map, rollover and Fn handling on this unit remain unverified.

**Touchpad (J08).** In a capacitive sensor example, electrodes under a surface detect changes in capacitance from a nearby finger (S56). A separate reporting example from Microsoft assigns each active contact an identifier and X/Y coordinates (S57). Tracking two IDs as both move together gives software information for scrolling. A change in their separation can indicate a pinch. Lenovo confirms multi-touch at platform level. Sensor technology, bus, supported gestures and Windows Precision Touchpad certification remain unverified.

## CMOS battery and timekeeping (J09)

The service manual calls the part a CMOS battery on p. 40 and an RTC battery on p. 41 within the same procedure. D08 records a coin-cell assembly. A battery-backed real-time clock (RTC) keeps track of calendar time while the computer is off (S58). This backup role is separate from the [main battery and charging circuit](BOARD_POWER_AND_CHARGING.md).

A clock repeatedly losing time after power removal would justify checking the timekeeping path. That symptom alone cannot establish a depleted cell. The record does not identify the cell chemistry, voltage, part number, remaining capacity or which firmware settings depend on backup power.

[Source register](SOURCE_REGISTER.md) · [Evidence table](EVIDENCE_TABLE.md) · [Remaining device evidence](PHASE_1_CHECKLIST.md)
