# CPU architecture baseline and applicability — Checkpoint 012

Sources retrieved 2026-12-23; consolidated 2026-12-24 (workspace UTC). This extends the conceptual CPU lesson, but **does not complete the Ryzen 3 3250U microarchitecture investigation**.

## What is established for the actual processor

D02 records the owner's Ryzen 3 3250U identification and 2 cores/4 logical processors. AMD S03 publishes Dali, 2 cores/4 threads, 192 KB L1, 1 MB L2, 4 MB L3, two DDR4 channels up to 2400 MT/s, PCIe 3.0 and integrated Radeon graphics. These are existing A01–A06 facts, not new findings in this checkpoint.

The evidence still does not establish per-core L1 instruction/data splits, cache associativity/latency/inclusivity, decode/dispatch width, reorder-buffer size, pipeline stages, execution-port counts, internal interconnect topology, graphics-memory policy or Lenovo's selected power limits. Published totals do not justify drawing a detailed internal floorplan.

## Two new sources and their limits

**S18 / X01 — Manufacturer verified, generation-level context:** AMD's [Zen Core Architecture](https://www.amd.com/en/technologies/zen-core.html), “Evolution of Zen Architecture,” “Zen” and “Zen 2” sections, plus boost-clock footnote GD-150. The page distinguishes the original Zen and later generations and specifically describes **Ryzen 3000 desktop processors** in its Zen 2 discussion. That is not an exact mapping of this **3250U mobile** processor. Do not infer Zen 2, desktop cache sizes, chiplet layout or IPC gains from the shared “3000” branding. The retrieved page's later-generation EPYC white papers are not applicable substitutes for a Dali manual.

AMD's boost footnote describes maximum boost as achievable by a single core during a bursty workload and dependent on conditions including cooling, motherboard/BIOS and software. Applied cautiously alongside S03, this supports teaching why “up to 3.5 GHz” is not a guaranteed all-core sustained frequency. It does not establish actual frequency, temperature or power on this laptop.

**S19 / X02 — Engineering inference based on an educational source:** [Computation Structures, Chapter 14: Instruction Set Architectures](https://computationstructures.org/notes/isas/notes.html), §§14.2.2–14.3. This is a general teaching reference, not an AMD manual. It explains the distinction between datapath and control, registers and ALU operations, the program counter/fetch-execute model, and an ISA as the hardware/software interface. Its example architecture and encodings are not x86 instructions and are not used as the 3250U's implementation.

## Beginner explanation: what executing an instruction means

A program supplies encoded operations. In the simplified model, a program counter identifies an instruction, control logic interprets it, and a datapath operates on register values or transfers data to/from memory. Results and the next instruction position are updated. Registers, arithmetic/logic and memory access have distinct roles. This is a useful functional explanation before introducing caches or multiple cores.

## Engineering explanation: a teaching model is not a pipeline diagram

The ISA describes the software-visible contract. Microarchitecture is a particular implementation of that contract. The following **Engineering inference** illustrates functional steps from S19; boxes do not represent verified pipeline stages or clock cycles, and no throughput or execution order is asserted for the 3250U.

```mermaid
flowchart LR
    PC["Next instruction position"] --> F["Fetch encoded instruction"]
    F --> C["Interpret operation and operands"]
    C --> E["Arithmetic / logic or memory operation"]
    E --> U["Update architectural result and next position"]
    U --> PC
```

Use the 2-core/4-thread specification to distinguish physical cores from OS-visible logical processors; do not draw four independent physical cores. Show the published cache totals as totals only. Add the separately sourced DDR4 command lesson and Toshiba storage lesson without inventing the SoC's internal bus wiring.

## Research result and next requirement

The general execution/ISA lesson and generation-applicability check have advanced. The exact Zen-generation mapping and detailed Dali microarchitecture remain unverified within this research package. No applicable AMD optimization/architecture manual was obtained. A future source must establish its relevance to the 3250U/Dali before its pipeline/cache details become device claims; neither a newer Zen white paper nor a similar processor's numbers suffice.

Third-party CPU pages and a candidate historical conference PDF were inaccessible in this pass; their URLs/results are recorded in SOURCE_REGISTER.md. Those failures are not proof the relevant documentation does not exist.
