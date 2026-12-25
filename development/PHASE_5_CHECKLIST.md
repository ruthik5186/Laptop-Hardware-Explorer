# Phase 5 · 3D laptop viewer

**In progress · checkpoint 031**

- [x] Create a Blender exterior study with four named assemblies. Verify the GLB fits the 3 MiB and 100k triangle budgets.
- [x] Load the viewer on request and render on demand. Provide orbit, zoom, selection, explosion and reset.
- [x] Share selection between the diagram, buttons and 3D study. Exercise recovery from missing assets and context loss on desktop and mobile widths.
- [ ] Measure the 10-second orbit at 1366 × 768 on the target laptop. Check idle rendering and driver memory on the Lenovo and test touch gestures on physical hardware.
- [x] Review the internal evidence and build six detached component studies with diagram selection, lift and isolation. Physical placement remains unverified.
- [x] Simplify the exterior geometry, verify model budgets, and check on-demand loading and switching between views at desktop and mobile widths.
- [x] Sample orbit and idle rendering in software Chromium. See the measurement below.
- [x] Reuse the renderer across views, dispose model textures and close decoded bitmaps. Check WebGL resources at both viewport widths.
- [x] Map real photographs to raised keys and memory, add studio reflections and refine the drive, processor and heatpipe.
- [ ] Obtain matching E41-55 views and part references for higher fidelity. Verify positions and dimensions before building an assembled internal view.

## Overview asset

Run `npm run dev` and choose **Laptop viewer → Open 3D**. The route is `#/viewer`. The default diagram keeps the component controls available without WebGL. Use the arrow keys and plus/minus on the focused canvas, or drag and pinch. The explode slider uses absolute offsets. Reset restores the camera and assembly positions while keeping the selected part.

[Blender source](../assets/blender/overview.py) exports [overview.glb](../public/models/overview.glb) in metres. Rebuild at the repository root with Blender 4.3 using `blender --background --python-exit-code 1 --python assets/blender/overview.py`. The script reads both JPEGs from the repository. [Photo sources, adaptations and licenses](../assets/blender/CREDITS.md) include the CC BY-SA 4.0 terms for the internal model. Initial JS is about 115 kB gzip. Vite flags the optional Three.js chunk at approximately 994 kB minified.

The four exterior groups use catalog IDs for selection. The form, key layout, screen finish, dimensions and separation distances are illustrative. The display identity comes from U07, the keyboard and enclosure descriptions from F07 and F09, and the touchpad description from J08. The diagram and model make no internal placement or disassembly claims. [Evidence register](../research/EVIDENCE_TABLE.md)

## Asset manifest · revision 031

| File | Top-level nodes | Bytes | Triangles |
|---|---|---:|---:|
| [Exterior](../public/models/overview.glb) | display, keyboard, case, touchpad | 1,192,040 | 6,312 |
| [Internal studies](../public/models/studies.glb) | study_cpu, study_memory, study_hdd, study_fan, study_heatsink, study_heatpipe | 1,410,688 | 16,288 |

The exterior embeds one 2048 × 1356 keyboard photo. The internal model embeds one 1536 × 762 Micron photo. A shared [studio environment](../public/models/studio.hdr) adds 1,508,872 bytes on opening 3D. The first model and lighting together stay below 3 MiB for either view. The [viewer manifest](../src/features/viewer/parts.ts) maps node names to catalog IDs. The loader verifies a unique match for each expected root.

Choose **Internal parts** in Diagram or 3D. In 3D, lift a chosen component or isolate it at the center. Switch selections while isolated to compare parts. Reset restores the whole study. The spacing, dimensions, chip counts and HDD cutaway are teaching illustrations. D16, D10 and D05 identify the processor, RAM and drive. D08 and J02–J03 describe the cooling assembly. [Study bindings](../architecture/LEARNING_AND_SIMULATION.md#binding-and-accessibility-rules)

## Stability checks

Run `npm run build` then `npm run test:e2e` with Chromium installed. The [viewer tests](../tests/e2e/viewer.spec.ts) track created and deleted WebGL2 buffers and textures at desktop and 360 px widths. Four round trips returned to the same live counts for each model on one rendering context. Chromium reported context loss after closing each of two sessions. This verifies browser behavior. Physical GPU memory reclamation still needs testing on the target device.

## Local measurement

In headless Chromium 156 with SwiftShader at 1366 × 768, the internal overview recorded 153 WebGL clears in a ten-second orbit and zero in a two-second idle interval. The reciprocal of the median clear interval was 16.7 FPS, up from 11.1 FPS for these assets at fixed resolution. The drawing buffer went from 635 px wide to 317 px during orbit and returned to 635 px within one second of stopping. The simpler assets at checkpoint 030 measured 36.8 FPS. The revised model remains below the 30 FPS goal in software. Sampling used the production preview, a warmed view and one ArrowRight input per animation frame, counting WebGL2 clear calls as a proxy for rendered frames. This measures local software rendering. Target-device checks remain open above.

[Setup and verification](README.md) · [Roadmap](../architecture/PHASE_2_CHECKLIST.md#development-roadmap)
