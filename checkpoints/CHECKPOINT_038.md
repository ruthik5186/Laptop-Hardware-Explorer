# Checkpoint 038 — Default rendering and component finishes

2026-12-25 UTC · Branch `work` · Follows [037](CHECKPOINT_037.md) at `2107929`.

Phase 5 remains in progress. The viewer requests a low-latency WebGL2 context, bounds canvas updates to the stage and precomputes the photo transforms when alignment changes. During motion, opaque batches omit back-facing triangles before vertex shading. Index uploads cover only the active range and are skipped when the visible list is unchanged. The drive cover draws early and the chassis late so covered fragments can fail the depth test before shading.

Drawing resolution, photo sampling, lighting, inspection geometry and motion detail settings were retained. Browsers may ignore the low-latency hint. Check for tearing and measure frame pacing on the physical Lenovo before closing Phase 5.

## Inspect the components

Open **Internal parts → Open 3D**. Isolate **Fan** to inspect tapered blades and **Memory** to see the raised edge contacts. Select **Hard drive → Show drive cutaway** and orbit to see the platter reflection follow the viewpoint. The spindle cap, screw slots, arm markings and curved conductors are illustrative. See [surface details](../assets/blender/CREDITS.md#surface-details--checkpoint-038).

The rebuilt internal asset contains 37,544 triangles, five embedded images and 2,816,780 bytes. The production build and 12 unit tests passed. Tests cover face winding, transparency restoration, platter tangent orientation, cooling landmarks and model budgets. The private photo viewer was checked with the original portrait. The JPEG, private HTML and screenshots stay outside Git.

## Performance

See the [Phase 5 checklist](../development/PHASE_5_CHECKLIST.md#checkpoint-038-verification) for the six-window results and [offline instructions](../development/README.md#offline-laptop-test) for the on-device test.

The final portrait run averaged **33.8 FPS** in Chromium 156 at 1366 × 768 with SwiftShader and the default page compositor. All six windows exceeded 30 FPS, with a minimum of 32.7 FPS. The longest gap was 386 ms. The buffer returned to full width after motion and both idle samples recorded zero clears. The result applies to this Cloud machine.

Without a portrait, the same build averaged **35.7 FPS** with a minimum interval of 33.8 FPS and a longest gap of 230 ms. The drawing buffer returned from 285 to 635 px. Both idle samples recorded zero clears.

Six targeted desktop and mobile-width browser tests passed for WebGL fallback, photo projection, two-sided inspection, extraction and orbit cancellation.
