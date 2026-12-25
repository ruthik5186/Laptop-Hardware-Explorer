# Phase 5 · 3D laptop viewer

**In progress · checkpoint 033**

- [x] Create a Blender exterior study with four named assemblies. Verify the GLB fits the 3 MiB and 100k triangle budgets.
- [x] Load the viewer on request and render on demand. Provide orbit, zoom, selection, explosion and reset.
- [x] Share selection between the diagram, buttons and 3D study. Exercise recovery from missing assets and context loss on desktop and mobile widths.
- [ ] Measure the 10-second orbit at 1366 × 768 on the target laptop. Check idle rendering and driver memory on the Lenovo and test touch gestures on physical hardware.
- [x] Review the internal evidence and build six detached component studies with diagram selection, lift and isolation. Checkpoint 032 integrates them into a service view.
- [x] Simplify the exterior geometry, verify model budgets, and check on-demand loading and switching between views at desktop and mobile widths.
- [x] Sample orbit and idle rendering in software Chromium. See the measurement below.
- [x] Reuse the renderer across views, dispose model textures and close decoded bitmaps. Check WebGL resources at both viewport widths.
- [x] Map real photographs to raised keys and memory, add studio reflections and refine the drive, processor and heatpipe.
- [x] Compare Lenovo’s E41-55 gallery, port images and maintenance drawings. Model the footprint, two-button touchpad, ports and approximate service layout.
- [x] Add the board, pack, RTC and WLAN groups. Provide top and underside presets, automatic framing, pan and local photo projection.
- [x] Map licensed ThinkPad hardware photographs to the motherboard, fan and drive underside. Tune material roughness and add raised circuit and connector details.
- [x] Add board inspection presets and controls for local image zoom and horizontal and vertical alignment.
- [x] Reduce shader work during camera motion and add a repeatable browser benchmark.
- [ ] Validate the layout against an original overhead E41-55 interior photograph. Obtain matching component photographs with permission for distribution before replacing illustrative textures.

## Overview asset

Run `npm run dev` and choose **Laptop viewer → Open 3D**. The route is `#/viewer`. The default diagram keeps the component controls available without WebGL. Use the arrow keys and plus/minus on the focused canvas, or drag and pinch. The explode slider uses absolute offsets. Reset restores the camera and assembly positions while keeping the selected part.

[Blender source](../assets/blender/overview.py) exports [overview.glb](../public/models/overview.glb) in metres. Rebuild at the repository root with Blender 4.3 using `blender --background --python-exit-code 1 --python assets/blender/overview.py`. The script reads six JPEGs from the repository. [Photo sources, adaptations and licenses](../assets/blender/CREDITS.md) include the CC BY-SA 4.0 terms for the internal model. Initial JS is about 117 kB gzip. Vite flags the optional Three.js chunk at approximately 997 kB minified.

The four exterior groups use catalog IDs for selection. The footprint and touch surface use PSREF dimensions. Key layout, screen finish, thicknesses and separation distances are illustrative. The display identity comes from U07, the keyboard and enclosure descriptions from F07 and F09, and the touchpad description from J08. The [layout notes](../assets/blender/CREDITS.md#e41-55-placement-references--checkpoint-032) distinguish service evidence from estimates. This viewer is unsuitable for repair guidance. [Evidence register](../research/EVIDENCE_TABLE.md)

## Asset manifest · revision 033

| File | Top-level nodes | Bytes | Triangles |
|---|---|---:|---:|
| [Exterior](../public/models/overview.glb) | display, keyboard, case, touchpad | 1,270,224 | 7,404 |
| [Internal studies](../public/models/studies.glb) | study_cpu, study_memory, study_hdd, study_fan, study_heatsink, study_heatpipe, study_board, study_battery, study_wifi, study_rtc | 2,909,520 | 29,236 |

The exterior embeds one 2048 × 1356 keyboard photo. The internal model embeds a Micron memory photo and four [ThinkPad texture crops](../assets/blender/CREDITS.md#hardware-surface-photographs--checkpoint-033). A shared [studio environment](../public/models/studio.hdr) adds 1,508,872 bytes on opening 3D. Each GLB stays below 3 MiB. Including the HDR, the first exterior load takes 2.65 MiB and the first internal load takes 4.21 MiB before transport compression. The [viewer manifest](../src/features/viewer/parts.ts) maps node names to catalog IDs. The loader verifies a unique match for each expected root.

Choose **Internal parts** in Diagram or 3D. In 3D, lift a chosen component or isolate it at the center. Switch selections while isolated to compare parts. Reset restores the whole study. The spacing, dimensions, chip counts and HDD cutaway are teaching illustrations. D16, D10 and D05 identify the processor, RAM and drive. D08 and J02–J03 describe the cooling assembly. [Study bindings](../architecture/LEARNING_AND_SIMULATION.md#binding-and-accessibility-rules)

## Stability checks

Run `npm run build` then `npm run test:e2e` with Chromium installed. The [viewer tests](../tests/e2e/viewer.spec.ts) track created and deleted WebGL2 buffers and textures at desktop and 360 px widths. Four round trips returned to the same live counts for each model on one rendering context. Chromium reported context loss after closing each of two sessions. This verifies browser behavior. Physical GPU memory reclamation still needs testing on the target device.

## Checkpoint 033 verification

Choose **Internal parts → System board → Isolate selection**. The **Power stages**, **Ribbon connector** and **Edge ports** presets frame illustrative circuits. Switch to **Hard drive → Underside** to inspect the example controller. In the assembled view, use the photo sliders to match the fan and drive edges. Centering restores the initial framing. Image processing stays in the browser.

Run `npm run build` and `npm run benchmark -- --headed` with Playwright Chromium installed on the Lenovo. Record the power mode and reported renderer. For software testing only, run `npm run benchmark -- --software` locally. The [benchmark](../scripts/benchmark.mjs) starts its own preview on loopback port 4193 and records WebGL clears as a frame proxy over a 10-second orbit at 1366 × 768. It reports the average rate and the reciprocal of the median clear interval. It also checks idle clears and restored buffer width.

Ordinary camera motion reuses the geometry and textures with vertex shading. Full studio reflections return when movement stops. An active local photograph keeps its projection shader throughout. Timing below covers the assembled view without a local photograph.

| Software orbit · Chromium 156 with SwiftShader | Clears | Median FPS |
|---|---:|---:|
| Checkpoint 032 rerun before edits | 67 | 7.2 |
| Checkpoint 033 with the same harness | 156 | 18.9 |
| Checkpoint 033 with the new benchmark | 200 | 28.0 |

The new benchmark averaged 19.9 FPS. Both final runs showed zero clears during two seconds of idle time. The drawing buffer narrowed from 635 to 317 pixels during movement and returned to 635 within one second. An intermediate model reached 36.4 median FPS before the final port and material changes. Results vary with load. The physical Lenovo and sustained 30 FPS remain unverified.

## Historical checkpoint 032 verification

The [GLB layout test](../tests/layout.test.ts) confirms the internal chassis spans 330 × 230 mm, all ten groups fit inside the plan, and each diagram marker lies within the corresponding projected bounding box. It checks consistency between the assets. Physical accuracy still requires comparison with the actual machine.

Two ten-second internal orbits in Chromium 156 with SwiftShader at 1366 × 768, using the method below without a local photograph, yielded 77 and 69 clears. Median-interval estimates were 8.7 and 6.6 FPS. Other checks overlapped the first run. Both idle samples recorded zero clears and the drawing buffer returned from 317 to 635 pixels. The new assembly is slower in software. Target-device performance is unknown.

The 30 FPS target applies to the physical Lenovo. Its verification remains open above.

## Historical local measurement · checkpoint 031

In headless Chromium 156 with SwiftShader at 1366 × 768, the internal overview recorded 153 WebGL clears in a ten-second orbit and zero in a two-second idle interval. The reciprocal of the median clear interval was 16.7 FPS, up from 11.1 FPS for these assets at fixed resolution. The drawing buffer went from 635 px wide to 317 px during orbit and returned to 635 px within one second of stopping. The simpler assets at checkpoint 030 measured 36.8 FPS. That model remained below the 30 FPS goal in software. Sampling used the production preview, a warmed view and one ArrowRight input per animation frame, counting WebGL2 clear calls as a proxy for rendered frames. This measures local software rendering. Target-device checks remain open above.

[Setup and verification](README.md) · [Roadmap](../architecture/PHASE_2_CHECKLIST.md#development-roadmap)
