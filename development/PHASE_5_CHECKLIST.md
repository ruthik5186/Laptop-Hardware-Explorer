# Phase 5 · 3D laptop viewer

**In progress · checkpoint 030**

- [x] Create a Blender exterior study with four named assemblies. Verify the GLB fits the 3 MiB and 100k triangle budgets.
- [x] Load the viewer on request and render on demand. Provide orbit, zoom, selection, explosion and reset.
- [x] Share selection between the diagram, buttons and 3D study. Exercise recovery from missing assets and context loss on desktop and mobile widths.
- [ ] Measure the 10-second orbit at 1366 × 768 on the target laptop. Record idle frames, GPU resource cleanup after repeated openings and touch behavior on a physical device.
- [x] Review the internal evidence and build six detached component studies with diagram selection, lift and isolation. Physical placement remains unverified.
- [x] Simplify the exterior geometry, verify model budgets, and check on-demand loading and switching between views at desktop and mobile widths.
- [x] Sample orbit and idle rendering in software Chromium. See the measurement below.

## Overview asset

Run `npm run dev` and choose **Laptop viewer → Open 3D**. The route is `#/viewer`. The default diagram keeps the component controls available without WebGL. Use the arrow keys and plus/minus on the focused canvas, or drag and pinch. The explode slider uses absolute offsets. Reset restores the camera and assembly positions while keeping the selected part.

[Blender source](../assets/blender/overview.py) exports [overview.glb](../public/models/overview.glb) in metres. Rebuild at the repository root with Blender 4.3 using `blender --background --python-exit-code 1 --python assets/blender/overview.py`. The revised exterior adds key markings, vent slots, feet and a front indicator. Continuous screen ribbons replace individual boxes. Simplified bevels and omitted UV coordinates reduce geometry and transfer size. Initial JS is about 115 kB gzip. Vite flags the optional Three.js chunk at approximately 990 kB minified.

The four exterior groups use catalog IDs for selection. The form, key layout, screen artwork, dimensions and separation distances are illustrative. The display identity comes from U07, the keyboard and enclosure descriptions from F07 and F09, and the touchpad description from J08. The diagram and model make no internal placement or disassembly claims. [Evidence register](../research/EVIDENCE_TABLE.md)

## Asset manifest · revision 030

| File | Top-level nodes | Bytes | Triangles |
|---|---|---:|---:|
| [Exterior](../public/models/overview.glb) | display, keyboard, case, touchpad | 449,244 | 8,424 |
| [Internal studies](../public/models/studies.glb) | study_cpu, study_memory, study_hdd, study_fan, study_heatsink, study_heatpipe | 281,408 | 5,368 |

Both files use the Blender source above and material colors without image textures. Each loads on request. The [viewer manifest](../src/features/viewer/parts.ts) maps node names to catalog IDs. The loader verifies a unique match for each expected root. The previous exterior used 1,847,896 bytes and 25,932 triangles.

Choose **Internal parts** in Diagram or 3D. In 3D, lift a chosen component or isolate it at the center. Switch selections while isolated to compare parts. Reset restores the whole study. The spacing, dimensions, chip counts and HDD cutaway are teaching illustrations. D16, D10 and D05 identify the processor, RAM and drive. D08 and J02–J03 describe the cooling assembly. [Study bindings](../architecture/LEARNING_AND_SIMULATION.md#binding-and-accessibility-rules)

## Local measurement

In headless Chromium with SwiftShader at 1366 × 768, the internal overview recorded 327 WebGL clears in a ten-second orbit and zero in a two-second idle interval. The reciprocal of the median clear interval was 36.8 FPS. Sampling used the production preview, a warmed view and one ArrowRight input per animation frame, counting WebGL2 clear calls as a proxy for rendered frames. This measures local software rendering. Target-device checks remain open above.

[Setup and verification](README.md) · [Roadmap](../architecture/PHASE_2_CHECKLIST.md#development-roadmap)
