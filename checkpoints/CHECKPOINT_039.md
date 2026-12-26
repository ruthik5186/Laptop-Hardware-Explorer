# Checkpoint 039 — Frame pacing and board details

2026-12-26 UTC · Branch `work` · Follows [038](CHECKPOINT_038.md) at `ab97c67`.

Phase 5 remains open pending measurements on the physical E41-55.

## Motion

The viewer prepares motion shaders after loading and reuses camera calculations during keyboard orbits. Motion batches retain every face that could become visible within 9 mm of the cached camera position. The GPU performs the final back-face check. A closed drive can skip its controller, PCB and aluminium mesh individually when a conservative projection fits behind its gasket. Cutaway and isolated inspection bypass that optimization.

The viewer retains the previous motion and inspection resolutions, lighting, material textures, photo projection and detail settings. The built-in **Test 30 FPS** now reports the 99th percentile gap, longest gap and number of gaps over 100 ms alongside six interval rates. A passing average can still hide a visible pause.

## Board inspection

Choose **Internal parts → Open 3D → System board → Isolate selection**. Check the recessed openings, tongues and retention tabs in **Edge ports**, package leads in **Power stages**, and latch stops and solder pads in **Ribbon connector**. [Source notes](../assets/blender/CREDITS.md#board-inspection-details--checkpoint-039) explain which features are approximate.

The internal GLB contains 40,628 triangles and five embedded images in 3,031,124 bytes. The private viewer uses the seven crops from the original portrait. The source JPEG, offline copy and captures remain outside Git.

## Verification

See the [test results](../development/PHASE_5_CHECKLIST.md#checkpoint-039-verification) and [offline procedure](../development/README.md#offline-laptop-test).

Both 60-second Cloud runs reached 30 FPS in every 10-second interval. The portrait averaged 32.7 FPS and the model alone averaged 33.4 FPS. Compared with a fresh 038 portrait run, the longest gap fell from 216 to 160 ms and the 99th percentile fell from 91 to 85 ms. Both portrait runs had 11 gaps over 100 ms. The model-only peak gap rose to 251 ms from 230 ms in the archived 038 test. Keep investigating stalls, especially at the start of motion.

The production build, type check and 14 unit tests passed.

Six desktop and mobile-width browser checks passed for WebGL resource reuse, two-sided inspection, photo projection, crop extraction and orbit cancellation. The rebuilt private HTML loaded all seven crops offline.
