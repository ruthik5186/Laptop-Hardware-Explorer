# Checkpoint 036 — E41-55 photo textures and on-device orbit test

2026-12-25 UTC · Branch `work` · Follows [035](CHECKPOINT_035.md) at `3cc1fb2`.

Phase 5 remains open. The supplied ZIP contained a 697 × 942 JPEG. The portrait preset extracted seven separate textures from that file. The private viewer starts with the photo applied to the fan, fin stack, heatpipe, battery, drive cover, radio and coin cell. The board, CPU and installed memory retain their reconstructed finishes. The photograph shows a loose memory module and hides the processor.

The private HTML and PNG crops are separate workspace deliverables. They contain identifying details. The repository contains the extraction code, calibration and illustrative model. Rebuild the private file with the [offline instructions](../development/README.md#offline-laptop-test). For another overhead photograph use manual four-corner projection.

## Model and checks

The internal GLB contains 30,208 triangles and occupies 2,363,864 bytes. New geometry includes the cell rim, spring and stamp, WLAN shield label, coax sockets, cooler clamp, fasteners and drive contacts. A failing dimension check caught an overhang during development. The corrected drive fits 100 × 69.85 × 7 mm. The production build and eight unit tests passed.

See the [checklist](../development/PHASE_5_CHECKLIST.md#checkpoint-036-verification) for performance, alignment limitations and the device test. Physical E41-55 verification, touch and driver memory checks remain open.

The private viewer averaged **23.0 FPS** in Cloud Chromium 156 with SwiftShader at 1366 × 768. Ten-second averages were 22.3, 22.7, 21.8, 24.0, 26.4 and 20.6 FPS. The 30 FPS target failed in this environment. Scrolling could restore full resolution during an orbit. The revised control kept motion at 228 px and restored 635 px after stopping. Both new browser cases passed on rerun. The CPU-rendered result does not establish performance on the owner’s GPU.
