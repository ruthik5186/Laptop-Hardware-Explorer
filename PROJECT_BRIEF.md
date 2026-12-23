# PROJECT: INSIDE MY LAPTOP
## Phase 1 — Verified Hardware Research and Technical Architecture

Act as a senior hardware reverse-engineering researcher, computer architecture engineer, 3D visualization specialist and senior frontend software architect.

We are developing a professional, interactive, educational web application called **Inside My Laptop**.

The application must explain the internal hardware, electronics, semiconductor architecture, electrical connections, communication protocols and software operation of my actual laptop.

## 1. EXACT TARGET DEVICE

Manufacturer: Lenovo  
Product: Lenovo E41-55  
Machine Type: 82FJ  
Full Machine Type Model: 82FJ00A0IH  
Country: India  
Processor: AMD Ryzen 3 3250U  
Installed RAM: 8 GB DDR4  
Storage: 2.5-inch SATA HDD  

Use the exact configuration as the primary target.

Do not substitute another E41-55 configuration or another Lenovo laptop.

## 2. PRIMARY OBJECTIVE

Build an interactive hardware engineering laboratory, not a static laptop specification website.

Users should be able to:

- Explore the physical internal components of the laptop.
- Rotate and inspect a 3D laptop model.
- Open an exploded view of the laptop.
- Select individual motherboard components.
- Understand how every component works internally.
- Follow electrical power pathways.
- Understand CPU, RAM and storage communication.
- Explore semiconductor fundamentals.
- Simulate laptop startup and POST.
- Understand UEFI/BIOS and operating-system booting.
- Learn component-level diagnostics.
- Study hardware failure mechanisms and repair principles.

Support two learning modes:

BEGINNER MODE:
Real-life analogies, simple explanations, visual demonstrations and step-by-step teaching.

ENGINEERING MODE:
Technical terminology, circuit theory, voltage/current behaviour, semiconductor physics, architecture diagrams, interfaces and detailed explanations.

## 3. MANDATORY TECHNOLOGY STACK

Use the following stack:

- React 19
- TypeScript
- Vite
- Three.js
- React Three Fiber
- Drei
- Tailwind CSS
- Motion for React
- Zustand
- React Router
- Zod
- SVG-based interactive diagrams
- Blender for 3D asset creation
- Vitest
- Playwright
- GitHub Pages

Do not replace the selected stack without explaining a concrete technical reason.

Do not introduce unnecessary backend infrastructure or paid services.

## 4. HARDWARE RESEARCH REQUIREMENTS

Start with research, not coding.

Prioritize primary sources:

1. Lenovo official PSREF.
2. Lenovo E41-55 Hardware Maintenance Manual.
3. AMD official Ryzen 3 3250U documentation.
4. Official component manufacturer datasheets.
5. Reputable technical documentation.

Research the following:

A. Processor:
- Zen architecture
- CPU cores and threads
- Cache hierarchy
- Instruction execution
- Integrated Radeon graphics
- Memory controller
- PCIe architecture
- Power management

B. Memory:
- Actual 8 GB configuration
- SO-DIMM arrangement
- DDR4 architecture
- Memory channels
- Timing and bandwidth
- Memory controller

C. Storage:
- Actual installed HDD
- HDD mechanical construction
- SATA interface
- Storage controller
- M.2 NVMe compatibility
- HDD versus SSD architecture

D. Motherboard:
- Board revision and part number
- Processor package
- Power-management ICs
- MOSFETs
- Capacitors
- Inductors
- BIOS flash
- Embedded controller
- Connectors
- Memory circuits
- Storage interfaces

E. Other assemblies:
- Cooling fan
- Heat sink
- Thermal interface
- Battery
- Charging circuit
- Wi-Fi card
- Speakers
- Display
- Keyboard
- Touchpad
- CMOS battery

F. Computer architecture:
- CPU/RAM communication
- SATA communication
- PCIe communication
- USB
- I2C
- SPI
- SMBus
- ACPI
- UEFI
- POST
- Bootloader
- Operating system

## 5. RESEARCH INTEGRITY

This requirement is critical.

Never invent a motherboard component, chip number, electrical connection, voltage rail or physical component location.

Every hardware claim must be classified as one of:

- Manufacturer verified
- Exact SKU documented
- Platform-level specification
- Photograph verified
- Engineering inference
- Unknown / needs investigation

Provide source URLs and citations for technical claims.

If exact documentation for MTM 82FJ00A0IH is unavailable, explicitly report the limitation.

Do not pretend that a generic E41-55 motherboard photograph represents our exact motherboard.

Distinguish platform compatibility from the hardware actually installed.

## 6. APPLICATION ARCHITECTURE

Design modular architecture with:

- 3D laptop viewer
- Exploded-view controller
- Interactive motherboard inspector
- Component information panel
- Electrical diagrams
- Data-flow diagrams
- Power-on simulator
- Thermal simulator
- Hardware diagnostics
- Learning modules
- Reference database

Every component should have a reusable structured TypeScript data record.

## 7. VISUAL EXPERIENCE

Create a premium engineering interface.

Design direction:

- Dark graphite interface
- Professional technical appearance
- Subtle cyan and amber accents
- Realistic 3D hardware
- Interactive component highlighting
- Smooth camera movement
- Responsive layout
- Accessible controls
- Mobile support

Avoid generic dashboard templates.

## 8. PERFORMANCE REQUIREMENTS

The website must run on relatively modest hardware.

Prioritize:

- Lazy loading
- Optimized GLB models
- Low-poly 3D assets
- Efficient rendering
- Responsive images
- 2D fallback mode
- Minimal initial JavaScript
- Reduced-motion support

Avoid unnecessary rendering and animation loops.

## 9. DEVELOPMENT RULES

Work in carefully controlled phases.

PHASE 1: Hardware research and evidence collection.

PHASE 2: Technical architecture and component database design.

PHASE 3: UI/UX design and application wireframes.

PHASE 4: Project setup and development environment.

PHASE 5: 3D laptop viewer.

PHASE 6: Individual hardware laboratories.

PHASE 7: Electrical and data-flow simulations.

PHASE 8: Testing, performance optimization and deployment.

Do not jump to implementation before research and architecture are approved.

When coding begins:

- Work file by file.
- Explain the purpose of each file.
- Provide complete code.
- Avoid unnecessary rewrites.
- Run appropriate tests.
- Report exact modified files.
- Verify TypeScript and production builds.
- Stop after each major module for review.

## 10. FIRST TASK

For this first session, DO NOT generate the website code.

Complete these deliverables:

1. Exact MTM-specific hardware research.
2. Evidence table with source links.
3. Confirmed and unconfirmed hardware inventory.
4. Ryzen 3 3250U technical architecture.
5. E41-55 motherboard architecture investigation.
6. Power and data-flow architecture.
7. Complete application architecture.
8. Recommended dependency list with reasons.
9. Initial folder structure.
10. Development roadmap with measurable completion criteria.

At the end, identify missing evidence and the exact photographs or information needed from me.

Your final output must be technically detailed, source-backed and implementation-ready.

Remember: this project is about understanding my actual Lenovo E41-55, not creating a generic laptop simulator.