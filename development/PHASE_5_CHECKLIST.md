# Phase 5 · 3D laptop viewer

**Closed with owner approval at checkpoint 053**

- [x] Create a Blender exterior study with four named assemblies. Verify the GLB fits the 3 MiB and 100k triangle budgets.
- [x] Load the viewer on request and render on demand. Provide orbit, zoom, selection, explosion and reset.
- [x] Share selection between the diagram, buttons and 3D study. Exercise recovery from missing assets and context loss on desktop and mobile widths.
- [x] Pass the [one-minute model orbit on the physical Lenovo](#checkpoint-048-verification) at the reported 1366 × 641 browser viewport.
- [x] Verify zero idle renders and stable counts in both modes on the [physical Lenovo](#checkpoint-052-verification).
- [x] Check logical texture storage across three photo load and removal cycles at both viewport widths.
- [x] Record Windows GPU process memory on the physical Lenovo. See [checkpoint 053](../checkpoints/CHECKPOINT_053.md#physical-gpu-memory).
- [x] Record owner acceptance of the [visual limitations](../checkpoints/CHECKPOINT_051.md#visual-review) and close Phase 5.
- [ ] Follow-up accepted at closure. Verify drag, pinch, release and selection on actual touch hardware.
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
- [x] Reconstruct the battery pack and connector using Lenovo figure 12 and recorded battery values. Fit a removable drive cover to the MQ04ABF100 dimensions.
- [x] Add four-corner perspective alignment and preserve the photograph during isolated battery and sealed-drive inspection.
- [x] Add a 60-second orbit with consecutive sampling windows, frame gaps and checks for idle activity before and after movement.
- [x] Fit six landmarks to the supplied E41-55 service photo and add a portrait alignment preset. See the [source notes](../assets/blender/CREDITS.md#e41-55-owner-photograph--034).
- [x] Replace all five internal donor images. Check the embedded texture names, triangle count and asset size.
- [x] Extend local photo inspection to the fan, heatsink, heatpipe, WLAN module and RTC cell. Keep the processor and installed RAM clear of the historical service image.
- [x] Measure the 60-second orbit in six windows with and without a test image.
- [x] Add seven local material crops to the E41-55 portrait preset and retain manual photo alignment.
- [x] Add RTC, radio, cooler and drive details and rebuild the internal GLB.
- [x] Add an in-browser orbit test with six consecutive intervals and cancellation.
- [x] Extract seven PNG crops from the supplied 697 × 942 JPEG and inspect the textured assembly in top view. See the limitations below.
- [x] Refine the intake, duct, copper centreline and clamp against the portrait. Check exported geometry against the fitted landmarks.
- [x] Combine solid meshes per part during assembly motion while retaining the original textured meshes and full-detail inspection.
- [x] Compare six consecutive orbit intervals with the original photograph and two Chromium compositor configurations.
- [x] Add tapered impeller blades, metallic memory contacts and drive cutaway detail. Keep the internal asset below 3 MiB and 100,000 triangles.
- [x] Request low-latency WebGL rendering and contain canvas updates within the 3D stage.
- [x] Sustain at least 30 FPS over six consecutive 10-second intervals in Cloud Chromium with the default compositor, both with and without the original portrait.
- [x] Add recessed port shells, contacts, power component leads and ribbon connector details. Inspect the three board close-ups.
- [x] Prepare motion shaders and reuse conservative face lists. Test closed-drive occlusion and reveal cases.
- [x] Report frame gap percentiles and stalls over 100 ms alongside six interval rates.
- [x] Prepare motion geometry during the initial draw and measure early and later gaps separately.
- [x] Add the fan intake lip, bearing cap, hub ridge and RTC cell retainer. Check the intake radius against the exported mesh.
- [x] Reuse recent view-dependent index lists, test replacement and transparency, and bound uploads over repeated orbits.
- [x] Limit outstanding GPU work during assembly motion and keep the latest camera input.
- [x] Apply directional roughness and relief to the copper cooler, aluminium fins and steel drive lid while preserving the colour UVs.
- [x] Check start and end gaps in the 60-second test. Add a strict benchmark combining the six rate windows with a 100 ms gap limit.
- [x] Precompute solid motion shading and skip camera visibility work for deferred draws.
- [x] Replace processor contact placeholders at runtime and check contact count, package height, upper terminals and the 100k triangle limit.
- [x] Make the exposed stepped board clickable in the diagram and exclude hidden components from 3D picking.
- [x] Move camera updates to input events, skip warm-up for inspection-only meshes and combine solid drive cover draws.
- [x] Add curved antenna jackets, shield grain and an illustrated Wi-Fi label. Check both cable ends.
- [x] Bound motion index updates across the full camera range and check visibility at six orbit radii.
- [x] Verify the opaque regions used for motion culling against the drive sheet, port shells and radio shield in the shipped GLB.
- [x] Reuse precomputed lighting in the photo preview and add circular relief and roughness to the RTC cell.
- [x] Keep one motion deadline, wait for queued camera input and test recovery after a blocked frame.
- [x] Prepare camera-dependent visibility updates when the assembly changes.
- [x] Register contact wear on both memory modules without changing their label UVs.
- [x] Skip motion triangles that cannot reach a pixel centre on supported software renderers. Retain the original hardware path.
- [x] Compare 48 model frames and 48 portrait frames with 045, including the rounded WebGL viewport.
- [x] Add a separate surface finish for the main battery wrap and check the label UVs.
- [x] Share exact position calculations in the software sample filter and preserve split shading indices.
- [x] Add moulded grain around the fan intake and show the active renderer and browser delays in the offline report.
- [x] Confirm zero model frame and callback gaps over 100 ms on the physical E41-55.
- [x] Follow the fan wire route from the portrait and fit a plug, guides and illustrative printed strip.
- [x] Register the heatpipe tip and four clamp marks to the service photograph. Add the short strap and copper surface variation.
- [x] Fit the loose SO-DIMM separately from the chassis. Add local board and RAM samples to the seven existing photo crops.
- [x] Model the drive bridge, mounting ears, board pad rows, memory socket clips and module passives. Add two keyboard-accessible board presets.
- [x] Measure the model and the original portrait in software Chromium for 60 seconds each.
- [x] Verify sustained 30 FPS with the original portrait on the physical E41-55. The [050 run](#checkpoint-051-verification) sustained 60 FPS with no gaps over 100 ms.
- [x] Compare separate idle resource snapshots in model and nine-texture modes in cloud Chromium.
- [x] Verify three photo cycles, emulated drag and pinch and return to idle at both widths.
- [x] Review both offline renders against the original portrait and record visual limitations.
- [ ] Follow-up accepted at closure. Check hidden geometry against additional views and replace the exterior keyboard reference when suitable imagery is available.

## Overview asset

Run `npm run dev` and choose **Laptop viewer → Open 3D**. The route is `#/viewer`. The default diagram keeps the component controls available without WebGL. Use the arrow keys and plus/minus on the focused canvas, or drag and pinch. The explode slider uses absolute offsets. Reset restores the camera and assembly positions while keeping the selected part.

[Blender source](../assets/blender/overview.py) exports [overview.glb](../public/models/overview.glb) in metres. Rebuild at the repository root with Blender 4.3 using `blender --background --python-exit-code 1 --python assets/blender/overview.py`. The script reads six JPEGs from the repository. [Photo sources, adaptations and licenses](../assets/blender/CREDITS.md) include the CC BY-SA 4.0 terms for the internal model. Initial JS is about 120 kB gzip. Vite flags the optional Three.js chunk at approximately 1,035 kB minified.

The four exterior groups use catalog IDs for selection. The footprint and touch surface use PSREF dimensions. Key layout, screen finish, thicknesses and separation distances are illustrative. The display identity comes from U07, the keyboard and enclosure descriptions from F07 and F09, and the touchpad description from J08. The [layout notes](../assets/blender/CREDITS.md#e41-55-placement-references--checkpoint-032) distinguish service evidence from estimates. This viewer is unsuitable for repair guidance. [Evidence register](../research/EVIDENCE_TABLE.md)

## Asset manifest · revision 051

| File | Top-level nodes | Bytes | Triangles |
|---|---|---:|---:|
| [Exterior](../public/models/overview.glb) | display, keyboard, case, touchpad | 1,270,224 | 7,404 |
| [Internal studies](../public/models/studies.glb) | study_cpu, study_memory, study_hdd, study_fan, study_heatsink, study_heatpipe, study_board, study_battery, study_wifi, study_rtc | 3,138,064 | 42,288 |

The exterior embeds one 2048 × 1356 keyboard photo. The internal model embeds two [original labels](../assets/blender/CREDITS.md#battery-and-storage-reconstruction--checkpoint-034) and three [original circuit and module textures](../assets/blender/CREDITS.md#internal-surface-reconstruction--checkpoint-035). A shared [studio environment](../public/models/studio.hdr) adds 1,508,872 bytes on opening 3D. Each GLB stays below 3 MiB. Including the HDR, the first exterior load takes 2.65 MiB and the first internal load takes 4.43 MiB before transport compression. The [viewer manifest](../src/features/viewer/parts.ts) maps node names to catalog IDs. The loader verifies a unique match for each expected root.

Choose **Internal parts** in Diagram or 3D. In 3D, lift a chosen component or isolate it at the center. Switch selections while isolated to compare parts. Reset restores the whole study. The spacing, dimensions, chip counts and HDD cutaway are teaching illustrations. D16, D10 and D05 identify the processor, RAM and drive. D08 and J02–J03 describe the cooling assembly. [Study bindings](../architecture/LEARNING_AND_SIMULATION.md#binding-and-accessibility-rules)

## Stability checks

Run `npm run build` then `npm run test:e2e` with Chromium installed. The [viewer tests](../tests/e2e/viewer.spec.ts) track created and deleted WebGL2 buffers and textures at desktop and 360 px widths. Four round trips returned to the same live counts for each model on one rendering context. Chromium reported context loss after closing each of two sessions. This verifies browser behavior. Physical GPU memory reclamation still needs testing on the target device.

## Checkpoint 052 verification

**Physical idle checks passed.** The owner supplied two screenshots from the 051 viewer. Both modes recorded zero renders over five seconds and 107 → 107 geometries. The model recorded 18 → 18 textures and 20 → 20 shader programs. Nine textures mode recorded 27 → 27 textures and 20 → 20 shader programs. The historical cloud counts below remain separate.

**Texture storage.** The [resource regression test](../tests/e2e/resources.spec.ts) tracked immutable 2D RGBA8 and sRGB8-alpha8 texture allocations in Chromium with SwiftShader. It sums four bytes per texel over the requested mip levels, truncating the level count as WebGL does. Each removal subtracts the deleted texture’s allocation. Run the [browser checks](README.md#idle-and-memory-checks) with the original 697 × 942 JPEG to reproduce the measurements.

| Stage | Live WebGL textures | Tracked texture bytes above baseline |
|---|---:|---:|
| Model | 22 | 0 |
| Whole photograph | 23 | 3,499,344 |
| Nine crops | 31 | 2,514,440 |
| After removal | 22 | 0 |

All three cycles at desktop and 360 px widths returned to 32,468,388 tracked bytes after each removal. These logical byte counts exclude other formats, render targets outside the tracked formats, geometry, decoded CPU images and driver overhead. They cannot establish total GPU memory or Windows cache reclamation. The [closure assessment](../checkpoints/CHECKPOINT_052.md) distinguishes the roadmap criteria from outstanding physical checks.

## Checkpoint 051 verification

**Physical benchmark passed.** The owner supplied the 050 private viewer result for the E41-55 at a 1366 × 641 browser viewport. The renderer was ANGLE on AMD Radeon Graphics (0x000015D8) through Direct3D 11. All six consecutive ten-second windows reported **60.0 FPS** in **Nine textures** mode. The 99th percentile frame gap was at most 19 ms. The longest frame and browser callback gaps were each 40 ms. Both counts above 100 ms were zero. This is separate from the [047 model result](#checkpoint-048-verification). The screenshot measures motion only.

**Idle checks.** Both 051 standalone builds ran from memory in cloud Chromium at 1366 × 768 with external requests blocked. [Check idle resources](README.md#idle-and-memory-checks) sampled renderer counts after two seconds to settle. Both endpoints matched in each five-second interval.

| Mode | Idle renders | Geometries | Textures | Programs |
|---|---:|---:|---:|---:|
| Model | 0 | 107 | 18 | 18 |
| Nine textures | 0 | 107 | 27 | 20 |

**Photo lifecycle.** The [Chromium test](../tests/e2e/resources.spec.ts) with the original JPEG recorded 22 live WebGL textures before loading, 23 with the full image, 31 with nine crops and 22 after removal on each of three cycles at desktop and 360 px widths. Raw WebGL counts include renderer allocations outside the Three.js counters above. Emulated one-finger drag and two-finger pinch changed the image. After release, the idle check passed and the next two seconds produced no further clears. This does not measure Windows driver memory or physical touch response.

**Visual review.** The [checkpoint notes](../checkpoints/CHECKPOINT_051.md#visual-review) cover the assembly, fan, pack, covered drive, board, sockets, connector and RAM. Earlier pending physical performance notes below are historical.

## Checkpoint 050 verification

Choose **Internal parts → System board → Open 3D → Isolate selection**. Select **RAM sockets** to see the contacts and clips or **Drive connector** for the bridge and mounting ears. Select **Memory → Top view** to compare the two populated modules. The new [inspection meshes](../src/features/viewer/interconnects.ts) are excluded from whole-assembly motion batches. Both GLBs are unchanged.

Use the [offline instructions](README.md#offline-laptop-test) with the original JPEG. Choose **Test 30 FPS** while the assembly is visible and leave the tab in front for the full minute. Record the complete **Nine textures** result, including renderer and browser delays. The physical target requires all six rates ≥30 FPS and no draw gap above 100 ms including the boundaries.

**Cloud measurements.** Chromium 156 with SwiftShader at 1366 × 768. After the production build run `npm run benchmark -- --software --sustained` and repeat with `--photo="/path/to/laptop.jpeg"`. These tests count WebGL submissions. The second run uses the owner's original 697 × 942 image. Callback gaps and draw gaps may overlap.

| Mode | Six ten-second rates (FPS) | Mean FPS | Draw gaps >100 ms | Longest draw gap | Callback gaps >100 ms |
|---|---|---:|---:|---:|---:|
| Model | 29, 31.6, 25, 24.2, 24.2, 33.3 | 27.9 | 25 | 258.3 ms | 14 |
| Nine textures | 15.9, 22.8, 21.3, 16.8, 16.3, 31.5 | 20.8 | 63 | 330.3 ms | 40 |

Neither run met the 30 FPS or 100 ms gap target. Both idle samples recorded zero clears in each run and the buffer returned to full width after motion. The [physical pass](#checkpoint-048-verification) covers the 047 model only. The original photo and standalone HTML files stay outside Git.

## Checkpoint 049 verification

Choose **Internal parts → Heatpipe → Open 3D → Isolate selection → Top view**. Zoom in on the processor end. The two retaining bars now have raised rims around the four visible marks. The pipe narrows where it ends over the plate. The copper surface has mottled colour and retains the brushed relief.

The [geometry tests](../tests/cooler.test.ts) project the model through the same four-corner transform as the private viewer. All four marks fall within one pixel of their [reference locations](../assets/blender/CREDITS.md#heatpipe-and-cold-plate--checkpoint-049). The tip falls within two pixels. These are alignment checks against the source used to fit the model. Depth remains an estimate.

The [physical model pass](#checkpoint-048-verification) applies to 047. The private photograph benchmark remains open.

## Checkpoint 048 verification

**Model passed on the physical E41-55.** The owner supplied a screenshot of the built-in test from the 047 model viewer. The browser viewport was 1366 × 641. ANGLE reported AMD Radeon Graphics through Direct3D 11. The six consecutive ten-second rates were **60.1, 60.0, 60.0, 60.0, 60.0 and 60.0 FPS**. Each exceeded the 30 FPS requirement. The 99th percentile gap was at most 25 ms. Both the longest frame gap and the longest browser callback gap were 34 ms, with zero gaps above 100 ms in either measure.

This records the owner's model result on 047. A separate [private photograph run](README.md#offline-laptop-test) remains open. The historical SwiftShader measurements below describe the cloud environment. They do not invalidate the hardware result.

**Component inspection.** Choose **Internal parts → Fan → Open 3D → Isolate selection → Top view**. Check the printed strip, the leads under the two guides and the bend over the shroud. The [reconstruction notes](../assets/blender/CREDITS.md#fan-wiring-and-label--checkpoint-048) describe the estimates and the plug landmark.

## Checkpoint 047 verification

**What changed.** Software motion now reuses the projection of each exact position in a batch, keeping split vertices for shading. The [fan duct](../assets/blender/CREDITS.md#fan-duct-finish--checkpoint-047) has a separate roughness and relief map. The offline orbit test distinguishes a rate pass with hitches from a smooth pass and reports browser callback delays and renderer information.

**Strict run.** Chromium 156 at 1366 × 768 used SwiftShader and the default compositor. Run `npm run build` then `npm run benchmark -- --software --require-smooth`. Repeat with `--photo="/path/to/laptop.jpeg"`. The target is 30 FPS in every ten-second window with no gap above 100 ms including the boundaries. WebGL submissions estimate frame rate. The physical laptop remains untested.

| Build | Six ten-second rates (FPS) | Mean FPS | Draw gaps >100 ms | Worst draw gap | Callback gaps >100 ms |
|---|---|---:|---:|---:|---:|
| 046 model rerun | 23.6, 22.4, 19.4, 12.4, 12.5, 16.6 | 17.8 | 122 | 1,188.8 ms | 97 |
| 047 model | 16.0, 27.9, 25.2, 18.2, 22.1, 23.5 | 22.2 | 85 | 439.5 ms | 56 |
| 047 portrait | 20.2, 18.2, 17.2, 19.5, 17.6, 40.2 | 22.2 | 66 | 883.2 ms | 41 |

**Both modes failed.** The portrait's worst gap increased from 413.8 ms in the earlier 046 run. Both 047 runs returned to 635 px from 285 px and 228 px respectively, with zero idle clears before and after orbit. Aggregate CPU steal time over each process including setup was 43% and 41%. Host scheduling varied enough that the change in mean FPS cannot be attributed to code alone.

**Stationary control.** With the same model loaded, `npm run benchmark -- --software --stationary --sustained` recorded 3,240 callbacks and zero WebGL clears in 60 seconds. Even so, 15 callback gaps exceeded 100 ms and the longest was 2,451.5 ms. The browser can stall here while the viewer is idle. This separate run cannot establish which individual orbit delays came from rendering. Capture the [on-device report](README.md#offline-laptop-test) before selecting another renderer-specific change.

## Checkpoint 046 verification

**Motion fidelity.** A separate Chromium SwiftShader comparison loaded the 045 and 046 offline builds at 1366 × 768. From each starting view it sent five ArrowDown inputs followed by 43 ArrowRight inputs. After each draw, the test read RGBA pixels before presentation and counted indexed triangles. The two model runs began in the internal study with the processor selected. The two portrait runs began in the service preset. Readback was disabled for the timing runs.

| Mode | WebGL viewport | Frames | Changed bytes | Mean triangles 045 | Mean triangles 046 |
|---|---|---:|---:|---:|---:|
| Model | 286 × 215 | 48 | 0 | 15,535 | 8,444 |
| Owner portrait | 229 × 172 | 48 | 0 | 12,309 | 6,213 |

The first implementation used the drawing buffer width. Three rounds the viewport and floors the drawing buffer size, causing a one-pixel projection error at both tested widths. The final filter uses the viewport and preserves all tested motion pixels. It applies only to large batches on known single-sample software renderers up to 512 px per axis. Three temporary index ranges rotate independently of the existing 32 cached face lists. Full inspection retains the original geometry and adds the [battery film finish](../assets/blender/CREDITS.md#battery-film--checkpoint-046).

**Timing.** Run `npm run build` and `npm run benchmark -- --software --require-smooth`. Append `--photo="/path/to/laptop.jpeg"` for the portrait. The local harness allowed 120 seconds for setup. The [offline laptop test](README.md#offline-laptop-test) is available for the target device. Each 10-second window must reach 30 FPS, with no gap above 100 ms including boundaries, zero idle clears and full resolution after orbit.

Chromium 156 used SwiftShader and the default compositor at 1366 × 768. The two 046 runs restored the full 635 px width and had no idle clears before or after orbit. The model used 285 px in motion and the portrait used 228 px.

| Run | Six 10-second windows in FPS | Mean FPS | Gaps above 100 ms | Longest gap | Longest callback gap |
|---|---|---:|---:|---:|---:|
| 045 model rerun | 7.8, 8.5, 15.1, 22.5, 15.0, 21.2 | 15.0 | 148 | 1,472.3 ms | 1,454.1 ms |
| 046 model | 12.0, 20.4, 43.2, 22.8, 12.5, 8.5 | 19.9 | 141 | 431.1 ms | 427.4 ms |
| 046 portrait | 13.0, 15.2, 16.1, 9.5, 14.6, 21.9 | 15.1 | 143 | 413.8 ms | 408.0 ms |

**Both 046 modes missed the strict target.** The model was faster and its worst gap was shorter than in the fresh 045 comparison. Only one model window reached 30 FPS. CPU steal time from aggregate `/proc/stat` counters, including startup, was 47% for the baseline, 43% for the revised model and 47% for the portrait. The measurements include substantial host scheduling delays. The physical Lenovo and its graphics driver were unavailable.

## Checkpoint 045 verification

**Motion.** The viewer checks for further input after the first animation frame following the 650 ms deadline. This avoids using an elapsed timer alone to restore full inspection during a browser stall. A unit test covers a 3.5-second delay, renewed input in the same frame and cancellation. The per-frame pass checks the prepared list of camera-dependent meshes. The geometry, lighting, camera steps and drawing resolutions are unchanged.

**Detail.** The [memory contact finish](../assets/blender/CREDITS.md#memory-contact-finish--checkpoint-045) uses one 1,024 × 64 texture for relief and roughness on the plated fingers. The original colour UVs and both GLBs are unchanged. The source geometry remains at 69,976 triangles before motion copies.

**Timing.** Run `npm run build`, then `npm run benchmark -- --software --require-smooth`. Add `--photo="/path/to/laptop.jpeg"` to measure the portrait. The [offline test](README.md#offline-laptop-test) runs on the target computer. Chromium 156 used SwiftShader and the default compositor at 1366 × 768. The local harness allowed 120 seconds for loading. The strict test still requires at least 30 FPS in every 10-second window, no gap over 100 ms including boundaries, zero idle clears and full width after motion.

| Run | Six 10-second windows in FPS | Mean FPS | Gaps above 100 ms | Longest gap | Longest callback gap |
|---|---|---:|---:|---:|---:|
| 044 model rerun | 16.6, 10.9, 9.7, 10.1, 7.8, 16.9 | 12.0 | 220 | 384.4 ms | 345.5 ms |
| 045 model | 16.2, 8.7, 13.2, 10.2, 6.6, 8.1 | 10.5 | 231 | 750.2 ms | 684.0 ms |
| 045 portrait | 6.6, 6.6, 4.5, 4.1, 6.4, 13.9 | 7.0 | 233 | 933.0 ms | 1,083.7 ms |

**Both 045 runs failed the rate and gap requirements.** Both recorded zero idle clears and returned to 635 px from 285 px and 228 px respectively. The fresh model baseline was faster and had fewer hitches. Aggregate CPU steal time measured with `/proc/stat` over each process including setup was 48% for the baseline, 49% for the new model and 58% for the new portrait. No hardware GPU was available in Cloud. Physical Lenovo performance remains unverified.

## Checkpoint 044 verification

**Geometry.** For a box at 1,800 consecutive positions spaced 0.15 radians apart, the old and new filters produced 13 index updates at a 24.5 mm radius and 32 at 210 mm. At 320, 490, 1,500 and 2,000 mm, updates fell from 1,800 to 32 per mesh. The test checks every front-facing face. These are index attribute changes, not frame counts. The default benchmark follows the smaller 210 mm orbit.

For the three affected solid batches, a replay of the standard orbit over 1,800 positions using the exported meshes and runtime antenna geometry reduced average submitted triangles from 4,501 to 4,004 (11.0%). The drive cover fell from 630 to 136, the board from 3,177 to 3,175 and the radio from 693 to 693 after rounding. Totals use unrounded counts. This excludes all other batches and does not predict frame rate.

**Visual checks.** The [RTC finish](../assets/blender/CREDITS.md#rtc-metal-finish--checkpoint-044) adds a shared relief and roughness map in a second UV channel. Inspection geometry still totals 69,976 triangles before motion copies. The configured drawing widths at the benchmark viewport remain 285 px for motion without a photo, 228 px with the portrait and 635 px at rest.

**Performance.** Run `npm run build` and `npm run benchmark -- --software --require-smooth`. Append `--photo="/path/to/laptop.jpeg"` for the seven crops. The strict gate requires 30 FPS in each of six consecutive 10-second windows, no gap above 100 ms including both boundaries, no idle draws and full width after motion. See the [offline laptop test](README.md#offline-laptop-test).

Cloud Chromium 156.0.8078.79 used SwiftShader and the default compositor at 1366 × 768. The 044 runs allowed 120 seconds for setup. The orbit timing, image quality settings and thresholds were unchanged.

| Build | Six 10-second windows in FPS | Mean FPS | Gaps above 100 ms | Longest gap | Longest callback gap |
|---|---|---:|---:|---:|---:|
| 043 model rerun | 7.1, 8.0, 20.0, 27.5, 10.2, 9.5 | 13.7 | 202 | 555.3 ms | 481.2 ms |
| 044 model | 5.1, 30.9, 6.5, 3.5, 2.9, 1.2 | 8.3 | 130 | 3,306.8 ms | 3,237.5 ms |
| 044 portrait | 4.4, 6.1, 8.4, 5.9, 4.4, 5.3 | 5.8 | 235 | 1,016.6 ms | 833 ms |

**Both runs failed.** The model recorded fewer gaps over 100 ms than the fresh 043 run, a longer worst stall and lower mean FPS. It was already at 635 px at the last orbit sample and recorded one clear in the post-orbit idle window. The portrait moved at 228 px and recovered to 635 px with zero idle clears. Aggregate CPU steal time from `/proc/stat` across the two benchmark processes including setup was 53% and 58% respectively. This limits attribution of the timing differences. The regression, recovery during long stalls and verification on the physical Lenovo remain open.

## Checkpoint 043 verification

**Selection.** Choose **Internal parts**. Click the stepped blue area between Wi-Fi and memory, then check **System board**. In the 3D top view, the pack and the exposed controller to its right have separate targets. After isolating the board, clicking where the pack used to be keeps the board selected. **Explore system board** opens Motherboard. The Playwright regression checks passed at desktop and 360 px widths. The test uses chassis millimetres to avoid accidentally targeting the battery lip on a narrow canvas.

**Inspection.** Both GLBs are unchanged. The [wireless module](../assets/blender/CREDITS.md#wireless-module--checkpoint-043) replaces two 12-triangle bars with two 320-triangle tubes. Source geometry now totals 69,976 triangles before motion copies. Inspection includes an illustrated wireless label and brushed shield. The private viewer extracted all seven crops locally. No portrait or private bundle belongs in Git.

**Timing.** Run `npm run build`, then `npm run benchmark -- --software --require-smooth`. Add `--photo="/path/to/laptop.jpeg"` for the portrait. The [offline procedure](README.md#offline-laptop-test) covers the Lenovo. The target remains 30 FPS in every consecutive 10-second window, no gap above 100 ms including the boundaries, zero idle clears and full resolution after motion.

An intermediate model run ended at full width during sustained orbit. The 650 ms debounce could expire between delayed animation callbacks. The viewer now allows queued input to cancel restoration and limits this grace period to another 650 ms if callbacks stop. Unit tests exercise interrupted motion, cancellation and missing callbacks. An earlier version without the limit left the portrait at 228 px after the recovery period.

Cloud Chromium 156.0.8078.79 used SwiftShader at 1366 × 768 with the default compositor. After one loading timeout, the final runs allowed 120 seconds for setup. The measurement duration and thresholds were unchanged.

| Run | Six 10-second windows in FPS | Mean FPS | Gaps above 100 ms | Longest gap | Longest callback gap |
|---|---|---:|---:|---:|---:|
| 042 model rerun | 13.6, 1.3, 0.6, 1.5, 2.4, 5.3 | 4.1 | 92 | 6,115 ms | 6,100.8 ms |
| 043 model | 25.8, 26.1, 5.1, 0.7, 0.2, 3.5 | 10.2 | 57 | 9,697.6 ms | 8,755 ms |
| 043 portrait | 6.0, 6.4, 7.2, 0.3, 0.6, 5.1 | 4.3 | 153 | 9,984.2 ms | 9,375.1 ms |

Both final runs returned to 635 px from 285 px and 228 px respectively, with zero idle clears before and after orbit. Both failed the rate and gap checks. The model rerun improved mean FPS and hitch count relative to the fresh 042 run, but its worst gap grew. The host reported 48% and 61% CPU steal time respectively from aggregate `/proc/stat` counters across each benchmark process, including setup. The callback pauses and large variation from archived results make it difficult to attribute the difference to code alone. The regression and physical E41-55 verification remain open.

## Checkpoint 042 verification

Run `npm run build`, then `npm run benchmark -- --software --require-smooth`. Append `--photo="/path/to/laptop.jpeg"` for the seven-crop portrait. The strict check requires at least 300 WebGL clears in each of six 10-second windows, no gap over 100 ms including both boundaries, zero idle clears and restoration of the original width. The [offline viewer](README.md#offline-laptop-test) reports its six rates and gap statistics from the browser's animation callbacks. Physical panel smoothness still needs verification.

The model-only shader precomputes the local light factor for solid batches. The projection shader retains the original normals and colour attributes. The [processor finish](../assets/blender/CREDITS.md#processor-surfaces--checkpoint-042) adds a generated substrate map and rounded solder joints during load. The GLB on disk is unchanged. Runtime source geometry totals 69,360 triangles before motion copies.

Chromium 156.0.8078.79 ran at 1366 × 768 with SwiftShader. Results below use the default compositor except for the explicit CPU compositor comparison. The 041 archive and fresh rerun used identical application assets. Their wide variation limits what can be attributed to the rendering changes. An intermediate version explicitly flushed the GPU after every fence and still missed the targets. That change was removed.

| Run | FPS by 10-second interval | Mean FPS | Draw gaps over 100 ms | Maximum draw gap |
|---|---|---:|---:|---:|
| 041 model, archived | 46.8, 49.4, 56.2, 55.7, 51.5, 38.3 | 49.7 | 3 | 157.7 ms |
| 041 model, fresh | 3.1, 0.6, 15.8, 30.9, 28.2, 30.4 | 18.2 | 82 | 4,962.6 ms |
| 042 model, first run | 28.9, 28.9, 20.5, 18.4, 15.9, 16.0 | 21.4 | 99 | 283.3 ms |
| 042 portrait | 18.1, 13.6, 14.0, 16.0, 32.3, 38.3 | 22.1 | 132 | 504.7 ms |
| 042 model, CPU compositor diagnostic | 15.4, 16.9, 11.3, 14.8, 47.3, 9.7 | 19.2 | 128 | 510.5 ms |
| 042 model, default repeat | 42.5, 18.0, 31.7, 29.1, 15.0, 31.5 | 28.0 | 87 | 363.7 ms |

**The strict target remains open.** All 042 runs restored 635 px after motion and had zero idle clears. Motion remained at 285 px for the model and 228 px with the portrait. The CPU compositor diagnostic and default repeat also tracked animation callbacks. The diagnostic recorded 131 callback gaps over 100 ms, peaking at 462.8 ms. The default repeat had 60, peaking at 352.1 ms. These timings show delays in delivery of camera input as well as in drawing. They cannot separate browser, GPU and host scheduling costs.

In a separate network-disabled Cloud browser check, **Test 30 FPS** in the standalone model-only HTML reported 33.2, 25.6, 12.4, 21.0, 23.4 and 28.5 FPS. It measured 78 gaps over 100 ms with a 2,992 ms maximum. This control samples renderer counters on animation callbacks after a two-second warm-up. It cannot guarantee the same results on the physical laptop.

## Checkpoint 041 verification

Run `npm run build` and `npm run benchmark -- --software --sustained --require-30 --photo="/path/to/laptop.jpeg"`, then omit the photo argument for the assembly alone. Cloud Chromium 156.0.8078.79 ran serially at 1366 × 768 with SwiftShader and the default compositor. The rerun used the 040 production code from `46228e6`. The photo test used all seven crops at full strength.

Each interval needs 300 WebGL clears to pass. Later stalls are clear-to-clear gaps over 100 ms starting at least one second into the orbit. The peak includes the first second. System load varies, so a single pair of runs cannot isolate a cause. See the [offline test](README.md#offline-laptop-test) for physical verification.

| Run | Six consecutive 10-second windows in FPS | Mean FPS | Later stalls | p99 gap | Peak gap |
|---|---|---:|---:|---:|---:|
| 040 portrait rerun | 16.8, 26.1, 39.2, 27.5, 34.7, 49.2 | 32.3 | 94 | 158.3 ms | 240.9 ms |
| 040 model rerun | 53.9, 48.2, 40.1, 23.1, 18.6, 42.9 | 37.8 | 66 | 142.0 ms | 342.8 ms |
| Angular cache, portrait | 42.2, 27.8, 31.9, 45.1, 52.6, 33.7 | 38.9 | 59 | 129.0 ms | 341.0 ms |
| Angular cache, model | 35.4, 39.2, 47.3, 37.5, 29.5, 42.6 | 38.6 | 54 | 128.0 ms | 218.9 ms |
| Queue limit, portrait | 40.2, 35.9, 49.6, 49.1, 44.6, 51.2 | 45.1 | 3 | 66.9 ms | 131.7 ms |
| Queue limit, model | 24.1, 35.8, 47.2, 43.2, 43.1, 39.9 | 38.9 | 29 | 113.3 ms | 343.5 ms |
| 041 portrait, prepared cache | 44.9, 44.8, 46.8, 40.7, 52.2, 48.7 | 46.4 | 0 | 52.6 ms | 93.9 ms |
| 041 model, prepared cache | 46.8, 49.4, 56.2, 55.7, 51.5, 38.3 | 49.7 | 3 | 61.2 ms | 157.7 ms |

Both final runs passed all six windows with no idle clears before or after the orbit. Motion widths remained 228 px with the portrait and 285 px without it, returning to 635 px. The first-second peaks were 88.6 ms and 94.4 ms respectively. Three model-only pauses still exceeded 100 ms. The archived 040 runs below were smoother than the fresh baseline, with 10 and 16 later stalls respectively. Physical laptop checks remain open.

The cache reserves about 3.26 MiB of additional 16-bit index storage on each of the CPU and GPU for this model. The unit test checks 1,800 camera positions per orbit type, verifying that visible box faces are retained with at most 32 index updates. The [metal finish](../assets/blender/CREDITS.md#machined-surfaces--checkpoint-041) shares one 256 × 256 texture with mipmaps. The original GLB remains unchanged.

## Checkpoint 040 verification

Run `npm run build` followed by `npm run benchmark -- --software --sustained --require-30 --photo="/path/to/laptop.jpeg"`. Repeat without the photo argument. For the physical laptop, use the [offline viewer](README.md#offline-laptop-test) in the foreground at 1366 × 768 and choose **Test 30 FPS**. Record the six rates and gap statistics.

Cloud Chromium 156.0.8078.79 used SwiftShader and the default compositor. The software benchmark measures WebGL clears. The initial preparation draw runs with automatic clearing disabled and finishes before sampling. Each 10-second window requires at least 300 clears. The first-second maximum includes time to first clear and gaps beginning before 1,000 ms. Later counts include gaps starting at or after that boundary.

| Orbit | FPS by 10-second interval | Mean FPS | First second max | p95 / p99 gap | Longest gap | Over 100 ms, total / later |
|---|---|---:|---:|---:|---:|---:|
| Original portrait | 38.1, 54.8, 56.9, 49.5, 47.4, 54.8 | 50.3 | 139.7 ms | 45.8 / 82.5 ms | 150.4 ms | 11 / 10 |
| Model only | 46.2, 44.2, 58.0, 51.6, 50.3, 47.9 | 49.7 | 52.4 ms | 45.7 / 80.1 ms | 204.2 ms | 16 / 16 |

Both runs met the interval target and recorded zero clears before and after motion in the idle samples. The buffer returned to 635 px from the same motion widths as 039, 228 px with the seven portrait crops and 285 px without.

The early model-only stall in 039 reached 250.6 ms. The worst gap this time began 15.4 seconds into motion. Compared with the archived runs, the portrait peak fell from 159.8 to 150.4 ms. The portrait count over 100 ms held at 11 and the model-only count rose from 7 to 16. Cloud scheduling and machine load vary between runs. These samples do not isolate the effect of the code change or verify the Lenovo display.

## Checkpoint 039 verification

After `npm run build`, run `npm run benchmark -- --software --sustained --require-30 --photo="/path/to/laptop.jpeg"` and repeat without the photo argument. Each of the six consecutive 10-second windows must contain at least 300 WebGL clears. Frame gaps measure time between clears. They cannot establish display refresh or tearing on a physical panel.

For the [offline laptop test](README.md#offline-laptop-test), keep the viewer in the foreground at 1366 × 768 and choose **Test 30 FPS**. Record all six rates, the 99th percentile gap, longest gap and count over 100 ms. Repeat without the photo. The browser test samples completed render counts once per animation frame, so timings can differ from the command-line clear measurements.

Chromium 156.0.8078.79 ran at 1366 × 768 with SwiftShader and its default page compositor. The portrait used all seven crops at full strength. The two final 039 runs met the interval target, with zero clears during both idle samples. Width returned to 635 px after motion from 228 px with the portrait and 285 px without it.

| Cloud run | FPS in each 10-second window | Mean FPS | p95 gap | p99 gap | Longest gap | Gaps over 100 ms |
|---|---|---:|---:|---:|---:|---:|
| 038 portrait rerun | 33.6, 34.6, 28.5, 31.7, 32.5, 32.9 | 32.3 | 69.6 ms | 91.1 ms | 216.3 ms | 11 |
| 039 portrait, 32 mm reuse radius | 29.6, 30.8, 31.2, 30.5, 31.1, 33.1 | 31.0 | 73.5 ms | 93.6 ms | 170.3 ms | 10 |
| 039 portrait, final 9 mm radius | 34.2, 34.6, 34.9, 31.2, 30.0, 31.2 | 32.7 | 69.0 ms | 85.3 ms | 159.8 ms | 11 |
| 039 model only, final | 33.4, 34.7, 34.9, 34.7, 30.5, 32.0 | 33.4 | 66.3 ms | 80.6 ms | 250.6 ms | 7 |

The smaller reuse radius limits the extra faces submitted near grazing angles. The worst portrait gap was shorter than in the 038 rerun, though the number over 100 ms stayed the same. Both final averages were lower than the archived 038 results below. The model-only peak occurred 102 ms into the orbit and exceeded the archived 230 ms. Runs vary with system load. Physical device performance remains unverified.

## Checkpoint 038 verification

The [surface notes](../assets/blender/CREDITS.md#surface-details--checkpoint-038) distinguish observed shapes and illustrative detail. Check the fan and memory in isolation and use **Hard drive → Show drive cutaway** to inspect the mechanism.

Run `npm run build` and `npm run benchmark -- --software --sustained --require-30 --photo="/path/to/laptop.jpeg"` in Cloud Chromium. The software option selects SwiftShader for WebGL. The browser keeps its default page compositor. The built-in test in the private offline viewer also uses the normal browser settings. Results are specific to the tested hardware and browser.

The WebGL context requests low latency at creation. Support varies by browser, and a desynchronized canvas can show tearing on some displays. The viewer retains the same artwork, lighting, photo strength, motion resolution and full-resolution inspection settings. The test requires at least 300 WebGL clears in each 10-second interval. This is a rendering proxy and does not measure physical display refresh.

Chromium 156.0.8078.79 at 1366 × 768 accepted the low-latency request. The original 697 × 942 JPEG supplied all seven crops at 100% strength. All measurements below used the default compositor. Omit the photo argument to exercise the model alone.

| Run | FPS by 10-second interval | Mean FPS | Longest gap | Sustained 30 |
|---|---|---:|---:|---|
| 037 portrait baseline | 22.2, 23.6, 23.4, 23.6, 21.5, 22.6 | 22.8 | 369 ms | No |
| 038 portrait before caching transforms and limiting uploads | 31.8, 33.1, 34.9, 29.2, 29.3, 34.4 | 32.1 | 533 ms | No |
| 038 portrait after those changes | 32.2, 32.1, 33.1, 35.1, 33.7, 35.3 | 33.6 | 143 ms | Yes |
| 038 final portrait with platter finish | 32.8, 34.1, 32.7, 35.0, 34.7, 33.7 | 33.8 | 386 ms | Yes |
| 038 final model only | 36.0, 36.3, 37.6, 36.5, 33.8, 33.9 | 35.7 | 230 ms | Yes |

The model-only run used a 285 px buffer during motion. The portrait runs used 228 px. All runs returned to 635 px after motion and recorded zero idle clears before and after orbiting. A passing interval can still include a noticeable hitch. Check frame pacing on the physical laptop.

## Checkpoint 037 verification

The [cooling geometry notes](../assets/blender/CREDITS.md#cooling-geometry--checkpoint-037) record the portrait landmarks and remaining uncertainty. The [batching code](../src/features/viewer/motion.ts) retains the original positions, normals, triangle indices relative to each source and linear colours. Solid surfaces share a draw within a part during assembly motion. Textures and the removable drive cover remain separate. The moving preview culls opaque back faces. The CPU reveal remains two-sided. Resolution factors, studio lighting at rest, isolation detail and photo sampling remain at checkpoint 036 settings.

Run `npm run build` followed by `npm run benchmark -- --software --sustained --require-30 --photo="/path/to/laptop.jpeg"`. Repeat with `--cpu-compositor` for a diagnostic that moves Chromium page compositing off the software GPU. Both use SwiftShader WebGL. The command reports a pass only when each 10-second interval reaches 300 WebGL clears. This estimates submitted frames. The viewer does not override browser settings. For the Lenovo use `--headed` in place of `--software` and omit `--cpu-compositor`, or follow the on-device instructions below.

Chromium 156 with SwiftShader at 1366 × 768, original JPEG, seven textures at 100% strength. Both runs restored the drawing buffer from 228 to 635 px and logged zero clears during the idle samples before and after the orbit.

| Page compositor | Six ten-second averages (FPS) | Mean FPS | Longest gap | Sustained 30 |
|---|---|---:|---:|---|
| Default | 22.2, 23.6, 23.4, 23.6, 21.5, 22.6 | 22.8 | 369 ms | No |
| CPU via diagnostic flag | 41.2, 41.9, 41.8, 42.6, 43.2, 41.6 | 42.1 | 102 ms | Yes |

Only the CPU-composited configuration passed. The difference between these two runs includes browser compositing costs. It does not measure a speedup from batching alone. Neither test verifies the laptop GPU.

## Checkpoint 036 verification

The original 697 × 942 JPEG was read from the owner’s ZIP. The [portrait preset](../src/features/viewer/serviceTextures.ts) generated separate battery, drive, fan, heatsink, heatpipe, WLAN and RTC textures. These rectangular crops can include adjacent hardware. Each mesh samples only its own portion. The private offline build opens with the original portrait. See [offline build instructions](README.md#offline-laptop-test).

In the top view the fan hub, battery label, drive sheet, WLAN shield and coin cell line up with the corresponding model groups. Some lettering from the camera watermark crosses the battery. The heatpipe bend and fan perimeter show edge mismatch. The RAM pair and blue board remain illustrative. The source cannot establish unseen depth or exact contact counts.

**On the E41-55** open the private HTML in a WebGL2 browser, maximize it and wait for the textured assembly. Choose **Test 30 FPS** and leave the window visible. The orbit warms up for two seconds, then counts animation frames where Three.js advanced its render counter. Passing requires at least 300 renders in each of six 10-second intervals. Record the viewport, six rates, browser, GPU and power mode. A browser render count cannot confirm physical display presentation. Use the CLI below for the fixed 1366 × 768 viewport and idle checks.

**Cloud result with the original photo** · Chromium 156, SwiftShader, 1366 × 768, seven textures, 100% strength. The private HTML was loaded from memory in a network-disabled browser via Playwright. Managed Chromium blocked direct file navigation. The six rates were **22.3, 22.7, 21.8, 24.0, 26.4 and 20.6 FPS**. Mean **23.0 FPS**. The 30 FPS target failed. The motion buffer measured 228 px and returned to 635 px. Before the resolution fix the six rates averaged 13.4 FPS. These runs measure the Cloud software renderer. The physical Lenovo remains untested.

The production build and eight unit tests passed. The 16 existing browser tests passed during development. The two new extraction and cancellation cases passed on desktop and mobile widths after fixing resolution recovery during scrolling.

## Historical checkpoint 035 verification

Build with `npm run build`. Run `npm run benchmark -- --sustained --headed --require-30` on the laptop, then repeat with `--photo`. Use `--photo="/path/to/portrait.jpg"` in place of `--photo` for the original uncropped portrait on your own machine. The automated photo case uses the 1470 × 1400 board artwork as a local image to exercise decoding and projection without private data. For software tests replace `--headed` with `--software`. Record the renderer, power mode and any thermal throttling. The threshold requires at least 300 WebGL clears per ten-second window for six consecutive windows. This is a rendering proxy. Display presentation and individual frame pacing can differ.

The viewer disables multisample antialiasing to reduce GPU work. Fine edges may appear sharper or jagged. Both projected and ordinary surfaces use simplified shading while moving. Full resolution, detail and reflections return after movement stops.

Chromium 156 with SwiftShader at 1366 × 768. The default view uses the normal orbit. Loading a photo starts in the viewer’s top view. Each test uses one right arrow event per animation frame. The mean uses elapsed time and the median estimate uses the reciprocal of the median frame interval.

| Mode | FPS by ten-second window | Mean FPS | Median FPS | Longest gap | Moving width |
|---|---|---:|---:|---:|---:|
| Default assembly | 34.2, 42.1, 50.6, 44.1, 40.9, 38.4 | 41.7 | 51.3 | 171 ms | 285 px |
| Projection before optimization | 32.3, 33.6, 32.6, 27, 33.8, 27.6 | 31.2 | 35.2 | 174 ms | 285 px |
| Projection after optimization | 48.6, 35.1, 36.8, 41.5, 37.6, 50.5 | 41.7 | 48.8 | 112 ms | 228 px |

Every run returned to the full 635 px width within one second and recorded zero clears in both two-second idle samples. The revised projection transforms vertices before interpolation and divides by the homogeneous coordinate in the fragment shader. Photo orbits use a smaller drawing buffer. The ordinary orbit is unchanged by this last adjustment. Results depend on CPU load and do not establish physical GPU performance.

## Historical checkpoint 034 verification

**Surface inspection.** Use **Main battery → Isolate selection → Top view** to read the design capacity. Switch to **Hard drive** for the sealed lid. Toggle **Show drive cutaway** to see the platter and arm. The GLB test checks the published drive dimensions and the 3 MiB internal asset budget. The installed drive sits under a black sheet as in the service photo. Isolation removes the sheet. The labels are reconstructions from the [battery record](../research/PHASE_1_REPORT.md) and [drive specifications](../research/TOSHIBA_MQ04ABF100.md).

**Photo registration.** Follow the [alignment instructions](../assets/blender/CREDITS.md#aligning-an-existing-photo). Unit tests map all four corners of a tilted image and reject crossed, reversed and degenerate outlines. Browser tests use a local test image to exercise picking, undo, keyboard input and the transition between an isolated photograph and the virtual cutaway. These checks do not verify the physical layout.

**Sustained orbit.** After `npm run build`, run `npm run benchmark -- --sustained --headed` on the target laptop. Record power mode and renderer. The software comparison uses `npm run benchmark -- --sustained --software`, Chromium 156 and SwiftShader at 1366 × 768, one ArrowRight event per animation frame, without a local photo. WebGL clears approximate rendered frames. Six ten-second windows show how the rate changes over a minute. The benchmark checks two seconds of idle time before and after motion and allows one second for resolution recovery.

The moving assembly skips small features such as contacts and capacitor bodies. The 650 ms delay before full shading reduces resolution changes during brief stalls. Isolation retains geometric detail. The performance figures below are individual software runs and depend on available CPU resources.

| Build | FPS in six consecutive windows | Mean FPS | Median FPS | Longest gap |
|---|---|---:|---:|---:|
| 033 baseline | 5.5, 16.5, 17.3, 19.1, 9.1, 13.8 | 13.6 | 26.0 | 861 ms |
| 034 | 22.1, 29.8, 17.7, 16.1, 24.6, 30.3 | 23.4 | 27.3 | 274 ms |

The 034 run recorded zero idle clears before and after motion. Buffer width dropped from 635 to 285 pixels while moving and recovered to 635 pixels within one second. Sustained 30 FPS remains unverified on the Lenovo.

## Historical checkpoint 033 verification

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

The [physical Lenovo model result](#checkpoint-048-verification) supersedes the earlier pending status. The [physical portrait result](#checkpoint-051-verification) supersedes the earlier pending status for nine textures.

## Historical local measurement · checkpoint 031

In headless Chromium 156 with SwiftShader at 1366 × 768, the internal overview recorded 153 WebGL clears in a ten-second orbit and zero in a two-second idle interval. The reciprocal of the median clear interval was 16.7 FPS, up from 11.1 FPS for these assets at fixed resolution. The drawing buffer went from 635 px wide to 317 px during orbit and returned to 635 px within one second of stopping. The simpler assets at checkpoint 030 measured 36.8 FPS. That model remained below the 30 FPS goal in software. Sampling used the production preview, a warmed view and one ArrowRight input per animation frame, counting WebGL2 clear calls as a proxy for rendered frames. This measures local software rendering. Target-device checks remain open above.

[Setup and verification](README.md) · [Roadmap](../architecture/PHASE_2_CHECKLIST.md#development-roadmap)
