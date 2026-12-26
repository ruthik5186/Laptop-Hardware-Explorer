# Checkpoint 047 — Shared motion calculations and fan duct finish

2026-12-26 UTC · Branch `work` · Follows [046](CHECKPOINT_046.md) at `cbfb936`.

## Why the target is still open

The earlier checkpoints reduced rendering work while the strict one-minute test continued to fail. The same 046 model averaged 19.9 FPS in its original run and 17.8 FPS in the repeat. The longest gap changed from 431 to 1,189 ms. Cloud CPU scheduling and SwiftShader both affect this test. Neither run measured the physical E41-55.

## Changes

During software rendering, the sample filter projects coincident positions once per batch. The board needs 3,460 projections for 12,420 vertices and the fan needs 2,973 for 8,822. Distinct normals, colours and triangle indices survive the lookup. The hardware rendering path, motion resolution and inspection geometry remain unchanged.

Choose **Internal parts → Fan → Open 3D → Isolate selection**. Tilt the fan to see the stippled moulding and smoother ring around the intake. The [surface finish](../assets/blender/CREDITS.md#fan-duct-finish--checkpoint-047) is illustrative. Both GLBs are unchanged. The portrait stays outside Git.

## Verification and next decision

See the [checklist](../development/PHASE_5_CHECKLIST.md#checkpoint-047-verification) for the strict measurements. The [offline test](../development/README.md#offline-laptop-test) now identifies the active renderer when available and reports browser callback gaps alongside the six FPS windows. A new stationary control measures browser timing while the viewer is idle.

Use the Lenovo report to decide where to profile next. If the browser names an integrated GPU, the software sample filter is inactive. Profile hardware draws and frame presentation there before spending more time on SwiftShader. If it names SwiftShader, check graphics acceleration and driver availability on the device first.

The strict runs both averaged 22.2 FPS. The model had 85 gaps over 100 ms and the portrait had 66. Even the stationary control recorded a 2.45-second callback gap with zero WebGL clears. This environment cannot reliably isolate viewer hitches through average FPS alone.

The production build, type check and 35 unit tests passed. The offline readback comparison repeated the 046 camera sequence. All 48 model and 48 portrait motion frames matched byte for byte. Average submitted triangle counts remained 8,444 and 6,213 respectively. The fan finish was reviewed separately at full resolution.

Six targeted Chromium tests passed with extended timeouts at desktop and 360 px widths, covering photo projection, two-sided inspection, orbit cancellation, seven crops and system board selection.
