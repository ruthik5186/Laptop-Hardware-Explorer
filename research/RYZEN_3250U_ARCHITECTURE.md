# Ryzen 3 3250U architecture

The E41-55 record shows two physical cores and four logical processors (D02). AMD identifies the 3250U as Dali and specifies 192 KB L1, 1 MB L2 and 4 MB L3 (S03). [U07](DEVICE_RESULTS.md) reports **Family 23 Model 24 Stepping 1** in decimal, or **17h/18h stepping 1**. This rules out treating the Model 20h A1 manual as the installed CPU reference.

[CPU-Z U09](CPU_Z_RESULTS.md) corroborates this signature and labels the processor Dali B1. The CPU tab reports two 32 KB 8-way L1 data caches, two 64 KB 4-way L1 instruction caches, two 512 KB 8-way L2 caches and a 4 MB 16-way L3. Use these local readings for the teaching model.

## Why cache totals cannot identify the revision (X08–X09)

Checkpoint 019 revises the earlier Model 20h hypothesis. Ten public Geekbench 6 submissions in [S74](SOURCE_REGISTER.md) report **LENOVO 82FJ, LNVNB161216, Ryzen 3 3250U** and **Family 23 Model 24 Stepping 1**. Those are decimal fields. Converting the family and model gives **17h/18h**, whereas AMD reference S21 covers **17h/20h** (decimal model 32). The reports may include repeated runs and do not establish this owner's CPU signature.

All ten report two 64 KB instruction caches, two 32 KB data caches, two 512 KB L2 caches and one 4 MB L3. The earlier Geekbench 5 example in S75 also reports those sizes. These corroborate a teaching layout, but the same totals can fit different model numbers.

The libcpuid table labels a Ryzen 3 3### match at decimal model 24 Picasso and at model 32 Dali (S75, S22). **The table uses the model as input.** Reversing a marketing codename to infer the installed signature is unreliable. Keep AMD's Dali product label from S03, use the product totals for this device and reserve S21 for comparisons. The [read-only check](DEVICE_CHECK.md) can distinguish the two signatures locally.

## Model 20h comparison only (X03–X04)

AMD's Model 20h A1 reference (S21 pp. 32–33) includes FP5 and describes the following configuration. Agreement with S03 is a useful cross-check. Multiple processors can share these totals.

| Resource | Model 20h A1 reference (X04) | Check against the 3250U |
|---|---|---|
| Core complex | Two cores, each running one or two hardware threads | Two threads per core would give the four logical processors recorded in D02 |
| L1 | Each core has 64 KB of instructions (4-way) and 32 KB of data (8-way) | 2 × (64 + 32) = 192 KB |
| L2 | 512 KB per core | 2 × 512 = 1024 KB, matching AMD's 1 MB |
| L3 | 4 MB shared between the cores | Count the shared cache once to obtain 4 MB |

A cache set with four ways can hold four different lines that map to that set. With simultaneous multithreading (SMT), two instruction streams on one core can make use of resources that would otherwise sit idle. They also compete for resources such as cache capacity and execution units. Four logical processors therefore give the scheduler four places to run threads, with no fixed speedup (S21 §2.1.8, S20 §§2.6 and 2.14).

## Following a load and an addition (X05)

This is an **illustrative Family 17h execution example**. AMD's optimization guide (S20 pp. 9, 16) references Models 00h–0Fh for its diagram. Its pipeline widths, queue sizes and cycle counts cannot be assigned to Model 20h from that diagram.

1. The front end predicts which instructions will be needed and fetches them. Decoding translates AMD64 instructions into internal operations. Complex instructions can use microcode.
2. Suppose one instruction loads a value and another adds it to a running total. The load needs an address. A translation lookaside buffer (TLB) caches mappings from virtual pages to physical pages. A TLB miss concerns the mapping. A data cache miss concerns the value. Either can occur independently.
3. A hit in the first-level data cache can supply the value locally. A miss can require lower cache levels and ultimately a DRAM request. The dependent addition waits for the value. Meanwhile a scheduler may issue unrelated ready operations out of order to integer or floating-point units.
4. Retirement tracks completed work and handles exceptions. Speculative work on a wrongly predicted path can be discarded. The order in which units finish work can differ from the program order visible to software.

See S20 §§2.3–2.4, 2.6–2.7 and 2.9–2.12. The [ISA lesson](CPU_ARCHITECTURE_BASELINE.md) explains what software sees.

## Where graphics and DDR4 meet (X06)

In S21 p. 33 and chapter 7, a coherent data fabric connects CPU, graphics, multimedia, I/O and DRAM. The unified memory controller provides the interface to two DDR4 channels. In a conceptual read, the fabric carries a request toward the controller, which must arrange DRAM commands according to bank state and timing. For a closed bank this includes opening a row before reading its columns. See the [DDR4 command example](DDR4_FOUNDATIONS.md).

Graphics work and CPU loads that reach the same memory channels can compete for bandwidth. The reference distinguishes graphics processing, video decoding and the display controller that supplies display output. AMD lists three graphics cores at 1200 MHz for this SKU (A06). Those are separate from the two CPU cores. U09 shows dual-channel operation and 1.99 GB DDR4 in the Graphics tab. Exact memory allocation, display wiring and arbitration policy remain unknown.

## Why clocks vary (X07)

S21 describes a system management unit with voltage, clock and thermal control. It also describes gating sections of L3 to save power. A requested performance state gives an incomplete picture of delivered speed. Section 2.1.4 compares cycles actually delivered during active time (APERF) with cycles at a reference rate (MPERF). The ratio over an active interval multiplied by the P0 reference frequency gives effective active frequency. Idle time matters separately.

For this SKU, S03 gives 2.6 GHz base, up to 3.5 GHz boost and 15 W default TDP. The boost figure describes a conditional peak (S18). Neither sustained clocks nor Lenovo's configured power limit can be recovered from those ratings.

## Interpreting the local signature

The Windows identifier agrees with S74. A direct CPUID capture could corroborate it. Under S21 CPUID function 1 EAX, base family Fh plus extended family 08h gives 17h. Extended model 2h with base model 0h gives 20h. A1 here expects stepping 1. The manual allows the base model field to vary by product. The local model is 18h, so its model field differs despite the same stepping.

If available, compare functions 80000005h ECX/EDX (L1 data/instructions), 80000006h ECX/EDX (L2/L3) and 8000001Eh EBX bits 15–8 plus one (threads per core when topology extensions are available). No such capture is in the device record. Even matching fields would leave exact execution timings, firmware settings and physical board routing unverified.
