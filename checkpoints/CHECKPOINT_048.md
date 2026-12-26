# Checkpoint 048 — Laptop model test passed and fan assembly refined

2026-12-26 UTC · Branch `work` · Follows [047](CHECKPOINT_047.md) at `19cc235`.

## Laptop performance

**Passed in model mode.** The owner's checkpoint 047 screenshot shows the E41-55 running AMD Radeon Graphics via ANGLE Direct3D 11 at a 1366 × 641 browser viewport. The six ten-second intervals measured 60.1, 60.0, 60.0, 60.0, 60.0 and 60.0 FPS. The longest frame and browser callback gaps were both 34 ms. Neither exceeded 100 ms at any point. The 99th percentile frame gap was at most 25 ms.

The [Phase 5 checklist](../development/PHASE_5_CHECKLIST.md#checkpoint-048-verification) records this hardware result separately from the older cloud software runs. Checkpoint 048 has not been timed on the laptop. The [private photograph test](../development/README.md#offline-laptop-test), idle and driver memory checks and physical touch checks remain open.

## Fan assembly

Choose **Internal parts → Fan → Open 3D → Isolate selection → Top view**. Follow the insulated leads from the boot, under the two guides and over the duct to the locking plug. Tilt the view to see the bend above the rim. The raised identification strip now carries a matte illustrated label.

The [photo registration notes](../assets/blender/CREDITS.md#fan-wiring-and-label--checkpoint-048) explain which details are estimates. The harness belongs to the fan during selection, lift and isolation. It is omitted during whole-assembly motion. Both GLBs and the camera resolution settings are unchanged. The portrait and private viewer remain outside Git.

## Verification

The production build, type check and 37 unit tests passed. The new tests check wire endpoints, intake and rim clearance, plug placement within four pixels of the portrait landmark and exclusion of the harness from motion batches.

Both offline viewers were built. Two isolated fan angles were inspected at full resolution. Six targeted Chromium tests passed with extended timeouts at desktop and 360 px widths, covering photo projection, two-sided inspection, seven crops, orbit cancellation and system board selection.
