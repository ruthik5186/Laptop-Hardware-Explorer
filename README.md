# Inside My Laptop

Educational hardware laboratory for Lenovo E41-55, MTM **82FJ00A0IH**. Lenovo lists **1 × 8 GB and FreeDOS** for this model. Screenshots show **16 GB** and the owner reports Windows 10.

**Phases 1–7 are closed. Phase 8 is in progress.** The owner accepted the [research limitations](research/PHASE_1_REPORT.md#unresolved-hardware-details-and-review-decision) at [checkpoint 023](checkpoints/CHECKPOINT_023.md).

## Phase 8 release testing

Run `npm ci`, `npm run build` and `npm test`. With Chromium installed for Playwright, run `npm run test:e2e -- release.spec.ts pages-viewer.spec.ts` to check direct routes, accessibility, deferred model loading and size budgets on the local production preview. The hosted Pages check is separate.

[Phase 8 checklist](development/PHASE_8_CHECKLIST.md) · [Checkpoint 064](checkpoints/CHECKPOINT_064.md) · [Pages preparation](development/PAGES_RELEASE.md)

## Phase 7 simulations

Open **Simulations → Power flow** to compare adapter power, battery operation and loss of both sources. Choose **Data flow** to follow a 4 KiB SATA read and compare success with a read error. Choose **Power-on to Windows startup** directly or continue from a powered system in **Power flow**. Compare a POST halt, a missing boot option and a successful Windows handoff. Use **Next step** or **Play**. Playback pauses for your decisions. You can switch between Beginner and Engineering while keeping the current path. These examples use illustrative timing and do not access your hardware.

Open **CPU heat and cooling** to try light and heavy workloads. Compare poor contact with restricted airflow. The bars show relative CPU and heatsink temperature rise. White marks show the same workload with good contact and clear airflow. Use **Back one step** to change a choice.

Under **Simulations → Hardware diagnostics**, choose a blank screen, a memory error, a storage delay, overheating or paused charging. Review the simulated observations and compare the two outcomes with **Back one step**. Each case explains what the evidence supports and which causes remain possible. No scan runs on your device. [Diagnostic research](research/HARDWARE_DIAGNOSTICS.md)

[Phase 7 checklist](development/PHASE_7_CHECKLIST.md) · [Checkpoint 061](checkpoints/CHECKPOINT_061.md)

## Phase 6 laboratories

Open **Explore** for cited guides for all 55 catalog entries in Beginner and Engineering modes. Use **Browse components** for the complete catalog. Relevant guides link to the existing labs. Open **Lessons** for guided labs on memory reads, Windows startup and cooling faults. Beginner and Engineering modes share the same decisions and outcomes. Follow the active components in each lab’s functional diagram. Use the transcript to review your choices and reveal the self-check answer at the end. [Phase 6 checklist](development/PHASE_6_CHECKLIST.md) · [Checkpoint 057](checkpoints/CHECKPOINT_057.md)

## Phase 5 viewer

Run `npm ci` and `npm run dev`, then choose **Laptop viewer → Open 3D**. Use **Internal parts** to explore ten selectable groups in an approximate E41-55 service layout. Select one and choose **Isolate selection** to inspect it in detail. With an isolated part and the canvas focused, use **Shift + arrow keys** to pan. Choose **Top view** for the plan or **Underside** while isolated. Isolate **System board** for close-ups of power stages, ribbon contacts, RAM sockets, the drive connector and edge ports. In the complete assembly, use **Compare an interior photograph** to align your own image locally using the E41-55 portrait preset or by marking four corners. The portrait preset extracts nine local textures. Choose **Test 30 FPS** for a one-minute orbit on your device. The report includes average and median FPS for each ten-second interval. Choose **Hard drive → Show drive cutaway** to see inside the sealed drive. The exterior supports an exploded view. See the [reference photographs and licenses](assets/blender/CREDITS.md) for the reconstructed internal surfaces, keyboard and studio lighting.

[Viewer checklist and controls](development/PHASE_5_CHECKLIST.md) · [Checkpoint 053](checkpoints/CHECKPOINT_053.md)

## Phase 4 development

- [Local setup and verification](development/README.md)
- [Phase 4 checklist](development/PHASE_4_CHECKLIST.md) · [Checkpoint 028](checkpoints/CHECKPOINT_028.md)

## Approved Phase 3 design

- [Desktop and mobile wireframes](design/WIREFRAMES.md)
- [Clickable wireframe and keyboard review](design/prototype/README.md)
- [Phase 3 checklist](design/PHASE_3_CHECKLIST.md) · [Checkpoint 027](checkpoints/CHECKPOINT_027.md)

## Approved Phase 2 design

- [Checklist and measurable roadmap](architecture/PHASE_2_CHECKLIST.md)
- [Technical architecture, dependencies and proposed folders](architecture/TECHNICAL_ARCHITECTURE.md)
- [Component database design](architecture/COMPONENT_DATABASE.md) · [Schema](architecture/catalog.schema.json) · [Current catalog](architecture/catalog.json)
- [Assembly coverage and units](architecture/ASSEMBLY_COVERAGE.md) · [Learning and simulation design](architecture/LEARNING_AND_SIMULATION.md)
- [Beginner and Engineering records](architecture/learning.json) · [Checkpoint 025](checkpoints/CHECKPOINT_025.md)

## Current research

- [CPU-Z verification of dual-channel memory, cache and graphics](research/CPU_Z_RESULTS.md)

- [Windows and LaptopCheck results](research/DEVICE_RESULTS.md)
- [Read-only check procedure](research/DEVICE_CHECK.md)
- [Current checkpoint](CHECKPOINT.md)
- [Motherboard and firmware review](research/MOTHERBOARD_AND_FIRMWARE.md)
- [Exact sales configuration and specification conflicts](research/FACTORY_AND_CONFLICTS.md)
- [Hardware diagnostics and failure mechanisms](research/HARDWARE_DIAGNOSTICS.md)
- [Hardware inventory](research/HARDWARE_INVENTORY.md): observations versus platform capabilities
- [Evidence register](research/EVIDENCE_TABLE.md): current claims and limitations
- [Phase 1 checklist](research/PHASE_1_CHECKLIST.md): completion criteria and remaining dependencies
- [Protocol and power foundations](research/PROTOCOL_AND_POWER_FOUNDATIONS.md): new educational research
- [PCIe transactions, NVMe queues and USB transfers](research/PCIE_NVME_USB.md)
- [Motherboard power and charging](research/BOARD_POWER_AND_CHARGING.md)
- [Cooling, Wi-Fi, display, speakers, input devices and RTC battery](research/ASSEMBLIES.md)
- [Power and data flows](research/POWER_AND_DATA_FLOW.md): evidence-labelled conceptual diagrams
- [Source register](research/SOURCE_REGISTER.md): citations and retrieval record
- [Toshiba MQ04ABF100](research/TOSHIBA_MQ04ABF100.md): verified model specifications
- [DDR4 foundations](research/DDR4_FOUNDATIONS.md): cells, ranks, module examples, commands and timing
- [Storage paths](research/STORAGE_PATHS.md) covers HDD mechanics, SSD comparisons and a SATA read
- [CPU architecture baseline](research/CPU_ARCHITECTURE_BASELINE.md): general execution model
- [Ryzen 3 3250U architecture](research/RYZEN_3250U_ARCHITECTURE.md) covers the Model 18h and 20h comparison, graphics, memory and power

[PROJECT_BRIEF.md](PROJECT_BRIEF.md) preserves original input, including the superseded RAM assumption. Earlier research notes and numbered checkpoints are historical; use the current inventory and evidence register to resolve conflicts. Raw personal images and identifiers are not included.
