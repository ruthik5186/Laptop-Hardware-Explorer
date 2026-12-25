# CPU-Z findings for the Lenovo E41-55

**U09 · CPU-Z 3.02.1 x64 · Reviewed 25 December 2026 UTC**

The owner supplied six screenshots. The CPU tab contains the cache panel. Module serial numbers and original images are excluded. [Earlier Windows and LaptopCheck results](DEVICE_RESULTS.md) provide the comparison.

## Memory and both SPD tabs (D10)

**Dual-channel operation is confirmed at capture.** Memory shows 16 GBytes DDR4 and Channel # `2 x 64-bit`. This is the active mode reading missing from U08. Windows reported equal populations on A and B. The SPD views identify both modules.

| Reading | Result |
|---|---|
| Slot #1 | Samsung M471A1K43EB1-CWE, DDR4, 8 GBytes |
| Slot #2 | Samsung M471A1K43EB1-CWE, DDR4, 8 GBytes |
| DRAM Frequency | 1197.6 MHz × 2 transfers per clock = 2395.2 MT/s, consistent with DDR4-2400 |
| Controller frequency / FSB:DRAM | 598.8 MHz / 1:12 |
| CL / tRCD / tRP / tRAS | 17 / 17 / 17 / 39 clocks |
| tRC / command rate | 56 clocks / 1T |

At the nominal rate, 2400 million transfers/s × 8 bytes × 2 channels gives **38.4 GB/s** peak. The CAS interval at the displayed clock is 17 × 1000 / 1197.6 ≈ **14.2 ns**. Actual throughput and end-to-end access latency require measurement.

**Speed discrepancy.** Both SPD views display Max Speed “2400 MHz” with empty timings tables. U08 shows Speed 3200 and ConfiguredClockSpeed 2400, and supplier S82 lists DDR4-3200. The live DRAM clock settles the operating rate. The SPD views cannot settle the maximum programmed profile, voltage, IC organization or rank. The one-rank reading comes from U07–U08 Attributes 1. Slot numbers do not map the physical sockets to A/B.

## CPU and cache panel (D16)

CPU-Z identifies Ryzen 3 3250U with Radeon Graphics, Dali, revision B1, FP5, 14 nm, 15 W Max TDP, two cores and four threads. Base fields F/8 and displayed extended family/model 17h/18h with stepping 1 agree with U07 decimal 23/24/1. The CPU-Z B1 label supplies device evidence independent of the Model 20h A1 reference comparison (S21). The sampled 1396.66 MHz core speed reflects a single operating point.

| Cache | CPU-Z size | Associativity |
|---|---|---|
| L1 data | 2 × 32 KB | 8-way |
| L1 instruction | 2 × 64 KB | 4-way |
| L2 | 2 × 512 KB | 8-way |
| L3 | 4 MB | 16-way |

The totals match AMD S03 (192 KB L1, 1 MB L2 and 4 MB L3). These fields do not establish cache latency, replacement policy or pipeline widths.

## Mainboard and graphics (D11, D17, D04)

- Mainboard repeats LENOVO LNVNB161216 and BIOS FECN18WW(V1.03) dated 14 January 2021. CPU microcode reads `0x8108109`. AMD Ryzen SOC rev. 00 and AMD FCH rev. 51 identify chipset fields. Neither gives a PCB revision or Lenovo service part number.
- CPU-Z lists PCI-Express 3.0 and a Graphic Interface with current and maximum x16 at 8.0 GT/s. The screenshots do not identify a physical x16 slot, a discrete GPU, or an M.2 lane count or negotiated speed. Keep those claims out of the board map.
- Graphics shows AMD Radeon Graphics, Lenovo, revision C4, 400.0 MHz core and 1200.0 MHz memory at capture. The latter agrees closely with the DRAM clock. CPU-Z reports 1.99 GBytes DDR4. Integrated graphics could explain much of the 2.1 GB hardware reservation in D04. A resource map would be needed to attribute it precisely. No separate VRAM chips or fixed graphics memory limit can be inferred.
