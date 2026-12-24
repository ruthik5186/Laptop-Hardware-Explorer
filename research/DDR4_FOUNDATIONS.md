# DDR4 organization, commands and timing — Checkpoint 014

Initial sources retrieved 2026-12-23, expanded 2026-12-24 (workspace UTC). This is a general DDR4 lesson anchored in a public manufacturer-linked example datasheet. It uses example chips. Installed module data is covered below.

## Sources and applicability

**S17:** Alliance Memory, [8Gb (x8, x16) DDR4 SDRAM, AS4C1G8D4B / AS4C512M16D4B](https://www.alliancememory.com/wp-content/uploads/AllianceMemory_AS4C512M16D4B_AS4C1G8D4B_8Gb_DDR4_Datasheet_Rev1.0_Sep2024.pdf), Rev. 1.0, September 2024, 357 pages. Discovery: manufacturer homepage → [DDR4 catalog](https://www.alliancememory.com/product/ddr4-sdram/) → [AS4C512M16D4B product page](https://www.alliancememory.com/AS4C512M16D4B/) → linked PDF. Selected relevant pages were read, not all 357 pages. The publicly linked file carries a “Confidential” footer; the repository contains paraphrased research and citations, not a redistributed copy.

S01/S03 already establish this laptop platform's DDR4-2400 capability; D03 establishes observed **16 GB** and Task Manager's displayed “2400 MHz.” S17 is a different, later chip family with a DDR4-3200 speed grade. Its chip identities, timing bin and bank counts are **examples**, not installed-component claims or an upgrade recommendation.

## Banks are not memory channels

**M01 — Manufacturer verified, example chips:** S17 pp1–2/Table 2 gives the x8 part four bank groups of four banks (16 total), and the x16 part two groups of four banks (8 total). Both are 8 Gb devices with different I/O widths. Row and column addressing choose locations within a bank. The x8/x16 notation describes per-chip data width, not module capacity or number of CPU channels.

This also shows why a generic DDR4 marketing statement about 16 banks cannot be applied to every DDR4 device. U07 reports one rank per module. The active channel mode remains unknown. Two populated sockets reported by firmware do not establish those details.

## Double data rate and bursts

**M02 — Manufacturer verified, example architecture:** S17 pp18,30 describes 8n prefetch and two data transfers per external clock cycle. READ/WRITE accesses are burst-oriented, with BL8 or a chopped BC4 operation. The functional description starts an access with ACTIVATE selecting a bank/row, followed by READ or WRITE selecting a starting column.

**Engineering interpretation:** for a hypothetical DDR4 interface running at **2400 MT/s**, the corresponding external clock is **1200 MHz**. MT/s counts transfers; MHz counts clock cycles. This explains the distinction without rewriting the unit actually shown in the owner's screenshot or claiming a measured clock signal.

**Document consistency:** p18 contains wording that appears to describe only “two” corresponding transfers for an entire 8n operation. The detailed p30 description specifies eight n-bit transfers for BL8. Use the detailed burst description; do not derive a two-transfer BL8 model from that sentence. Similarly, bank organization is taken from pp1–2/Table 2, not ambiguous wording in p30's introductory sentence.

## Open, access, close, refresh

**M03 — Manufacturer verified, example command behavior:** S17 pp131–133 describes ACTIVATE opening a row, PRECHARGE closing an open row, and a required precharge interval tRP before subsequent activation. A different row in the same bank requires closing the previous row first. READ/WRITE selection and burst behavior are described on p30.

**M04 — Manufacturer verified, example refresh behavior:** S17 p133 describes periodic REFRESH with a tREFI interval and a recovery interval tRFC. The example chips' p1 refresh specification uses 8,192 cycles across 64 ms in the stated 0–85°C case-temperature range and 32 ms above 85°C to 95°C. These are chip-specific operating conditions, not observations of the laptop's memory temperature or refresh policy. Self-refresh support is documented on p1.

The educational sequence below is **Engineering inference** simplifying the documented command model. It omits scheduling, overlapping banks and the full timing constraints; it is not a bus trace.

```mermaid
flowchart LR
    A["ACTIVATE: select bank and row"] --> R["READ or WRITE: select column and burst"]
    R --> P["PRECHARGE: close row when required"]
    P --> W["Respect timing before next activation"]
```

## Latency is not bandwidth

**M05 — Manufacturer verified:** S17 p40 defines CAS latency in clock cycles between the internal READ command and first output data; its read-latency expression includes additive latency: RL = AL + CL. Therefore CL alone is not complete CPU-to-memory access latency. S17 p2 lists 3200 MT/s, 22-22-22, and 13.75 ns for the example speed bin.

**Derived teaching examples — Engineering inference, not laptop measurements:**

- Example datasheet check: at 3200 MT/s the clock is 1600 MHz; 22 cycles / 1.6 GHz = **13.75 ns**. This agrees with S17 p2. It does not establish the owner's CAS setting.
- For an explicitly assumed **64-bit payload-wide** channel at 2400 MT/s, the arithmetic peak is 2400 million × 8 bytes = **19.2 GB/s**. Two such independent channels would have an aggregate arithmetic peak of **38.4 GB/s**. These are conditional calculations; actual width/population and sustained throughput are not verified here. Refresh, commands, access pattern and scheduling prevent interpreting the arithmetic ceiling as a benchmark result.

**M06 — Manufacturer verified, example voltage:** S17 p1 lists VDD/VDDQ 1.2 V ±60 mV and a separate VPP specification. These values support a generic DRAM supply discussion only. They do not verify the actual board's rail values or routing.

## How a cell becomes a readable bit (M07)

In conventional DRAM a capacitor stores charge and a transistor connects it to a bitline. Cells in a row share a control wire called the wordline. The following sequence uses the conventional DRAM background in S26 §2, figures 3–6, and the DDR4 commands in S17. The research paper's proposed segmented design and example timing values are outside this model.

1. Before activation, the bitline is prepared near half the supply voltage. ACTIVATE raises the selected wordline. Each connected cell shares charge with its bitline, moving the voltage slightly up or down.
2. The sense amplifier detects that small difference and drives the signal toward a full logic level. With the cell still connected, this also restores its charge. Together the sense amplifiers hold the active row as a **row buffer**.
3. Once the activation delay permits, READ selects columns from that buffer for a burst. The controller can access more columns in the same open row without another activation.
4. To open a different row in the same bank, the controller must allow restoration and other timing requirements to finish, then precharge the bank and wait before activating the next row. Auto-precharge can arrange the close. Even untouched cells gradually lose charge, so refresh maintains their contents.

A row hit can avoid both closing and opening a row. A closed bank needs activation, while a conflict with a different open row also needs precharge. That is why accesses at the same CAS setting can take different amounts of time. This example assumes a single target bank and omits queueing.

## How chips form a rank (M08–M09)

A **rank** is a set of devices selected together by a chip-select signal. Within the selected rank, the devices contribute different bits of each transfer. A **channel** is the controller's communication path. Two ranks on one module take turns using the same data lines. A **slot** holds the physical module. A row inside a chip and a rank across chips describe different levels of organization (S27).

Both Kingston examples below are non-ECC 260-pin DDR4-2400 SO-DIMMs with 1G × 8-bit devices and a 64-bit module interface (S28–S29).

| Example | Devices | Rank organization | Capacity as labelled |
|---|---|---|---|
| KVR24S17S8/8 | 8 | 1Rx8, one group of eight | 8 GB |
| KVR24S17D8/16 | 16 | 2Rx8, two selectable groups of eight | 16 GB |

For either example, eight devices × 8 bits = 64 bits per transfer. With a full eight-transfer burst, that is 8 × 64 / 8 = **64 bytes**. Adding the second rank doubles capacity here while keeping the same 64-bit path. The two-channel peak calculated above requires two independent channels.

Both datasheets specify a programmed SPD timing profile of 17-17-17 at 1.2 V for DDR4-2400. SPD describes module capabilities. Selected operating timings and channel mode require runtime evidence. [U07](DEVICE_RESULTS.md) reports two Samsung M471A1K43EB1-CWE modules of 8 GiB each, Attributes 1 and configured speed 2400. S82 lists 1Rx8 DDR4-3200 for that part. The configured rate and module rating serve different purposes. Neither example identifies an installed part.

See the [source register](SOURCE_REGISTER.md) and [device evidence requirements](PHASE_1_CHECKLIST.md) D10.
