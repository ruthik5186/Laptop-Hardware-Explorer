# Checkpoint 044 — Wide orbits and RTC detail

2026-12-26 UTC · Branch `work` · Follows [043](CHECKPOINT_043.md) at `baea38b`.

## Orbit rendering

At horizontal orbit radii above about 255 mm, checkpoint 043 could replace the index list on every camera step. The viewer now caches all 32 azimuth sectors through the 2 m camera limit. Separate horizontal and vertical bounds keep the face test conservative at shallow angles. The [motion tests](../tests/motion.test.ts) check visible faces and update counts over 1,800 positions at each of six radii.

The motion renderer skips a triangle only when the complete projected triangle stays behind an opaque section of its own assembly throughout the cached view region, or when the triangle faces away. The [geometry tests](../tests/occlusion.test.ts) check the bay sheet, USB shells and wireless shield against the exported GLB. Isolated inspection uses the original geometry. Two-sided rendering retains the complete index list.

The photo preview reuses precomputed lighting on solid batches. Each triangle has constant base colour, so interpolating the lit colour and scaling the highlight by the light factor preserves the previous blend. Photo coordinates and sampling, drawing resolutions, lighting and camera steps are unchanged.

## RTC cell

Choose **Internal parts → Open 3D → RTC battery → Isolate selection**. Choose **Top view**, then tilt the cell to see circular machining marks, the groove below the rolled rim and the spring contact. Reduce photo strength to inspect the [illustrated finish](../assets/blender/CREDITS.md#rtc-metal-finish--checkpoint-044). Both GLBs are unchanged. The private viewer and photograph remain outside Git.

## Verification

The production build, TypeScript checks and 27 unit tests passed. The offline camera checks covered the RTC cell, board ports and the drive cutaway. The private viewer extracted all seven local crops. See the [checklist and measurements](../development/PHASE_5_CHECKLIST.md#checkpoint-044-verification) and [offline laptop test](../development/README.md#offline-laptop-test).

Six desktop and mobile-width browser checks passed with extended waits during development. They covered the service view, portrait orbit and board selection before the final refinement of the visibility bounds. The final build passed the unit suite and ran both one-minute orbits in software Chromium.

**The 30 FPS goal remains open.** The model averaged 8.3 FPS with 130 gaps over 100 ms and one post-orbit idle clear. The portrait averaged 5.8 FPS with 235 gaps over 100 ms. The model was slower than the fresh 043 baseline of 13.7 FPS despite fewer index updates on wide orbits. Both runs experienced substantial host contention. No physical Lenovo measurement was available.
