# Checkpoint 035 — E41-55 internal surfaces and sustained rendering

2026-12-25 UTC · Branch `work` · Follows [034](CHECKPOINT_034.md) at `1956065`.

Phase 5 remains in progress. The viewer now uses a blue board with continuous artwork, ribbon tails, mounting rings, a modeled fan intake and hub, two Samsung module labels and an illustrative drive controller. The internal model contains five original JPEGs. The previous Micron and ThinkPad photographs remain archived as historical sources. The exterior keyboard still uses the Lenovo desktop reference.

## Inspect the photograph

In **Laptop viewer → Internal parts → Open 3D → Compare an interior photograph**, choose the original uncropped portrait locally and press **Align E41-55 service photo**. The preset applies the four chassis corners at 100% strength. Choose **Fan → Isolate selection → Top view** and lower the strength to compare the rendered duct with the photo. Repeat for the battery, covered drive, heatpipe, heatsink, WLAN or RTC. See the [surface notes](../assets/blender/CREDITS.md#internal-surface-reconstruction--checkpoint-035).

The reference was supplied inline. Its raw file was unavailable in the workspace. The reconstruction uses visual observations and the 034 coordinates. It contains no private image pixels or serials. The loose module in the photo differs from the installed pair. Single-view projection cannot recover occluded parts, exact routing or component depth.

## Verification

The build and eight unit tests passed. All 16 desktop and mobile-width browser tests passed, then all four projection cases passed again after shader tuning. The internal GLB occupies 2,257,976 bytes and contains 28,632 triangles.

In Chromium 156 with SwiftShader, the default assembly and the projected test image each averaged 41.7 FPS over 60 seconds. The lowest ten-second averages were 34.2 and 35.1 FPS respectively. WebGL clears approximate rendered frames. Individual gaps reached 171 and 112 ms. Both runs returned to full resolution within a second and recorded zero idle clears. Multisample antialiasing is disabled. During motion the 635 px buffer drops to 285 px in the default view or 228 px with projection, so moving edges may look softer. Physical Lenovo performance remains unverified.

See the [checklist](../development/PHASE_5_CHECKLIST.md#checkpoint-035-verification) for measurements and reproduction commands. Next verify the original image alignment, motion, driver memory and touch interaction on physical hardware.
