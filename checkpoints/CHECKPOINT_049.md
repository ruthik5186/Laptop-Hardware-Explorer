# Checkpoint 049 — Heatpipe and cold plate

2026-12-26 UTC · Branch `work` · Follows [048](CHECKPOINT_048.md) at `613da09`.

## Component changes

The E41-55 portrait guided the new transverse strap, four pressed marks and tapered pipe end. The plate now has a mottled copper finish that uses a separate texture channel from the brushed relief. The [source notes](../assets/blender/CREDITS.md#heatpipe-and-cold-plate--checkpoint-049) document the image landmarks and estimated dimensions.

Choose **Internal parts → Heatpipe → Open 3D → Isolate selection**. Use **Top view** to compare the marks with the photograph, then tilt to see the raised rims and the flattened tip. The additional geometry follows the heatpipe during selection, lift and isolation. The viewer builds the whole-assembly motion batch before adding these inspection details. Both GLBs and the resolution settings are unchanged.

## Verification

The production build, TypeScript check and 39 unit tests passed. The new tests cover photo registration, tip overlap and clearance, surface normals and the two texture channels. The [Phase 5 checklist](../development/PHASE_5_CHECKLIST.md#checkpoint-049-verification) retains the owner's 047 model pass. The physical laptop has not been benchmarked on 049. The [private photo test](../development/README.md#offline-laptop-test) remains open. The photograph and offline viewers stay outside Git.

Both offline viewers were built. The isolated heatpipe and cold plate were visually checked. Six targeted Chromium tests passed with extended timeouts at desktop and 360 px widths, covering projection, two-sided inspection, seven photo crops, orbit cancellation and system board selection.
