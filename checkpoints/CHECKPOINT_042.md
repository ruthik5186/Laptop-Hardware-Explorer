# Checkpoint 042 — Frame pacing and processor inspection

2026-12-26 UTC · Branch `work` · Follows [041](CHECKPOINT_041.md) at `fd542c5`.

## Motion

The viewer checks the two outstanding GPU fences before updating the triangle lists and drive visibility. Deferred frames skip this preparation. The local matrices of static meshes stay fixed while their parents still handle isolation and lift. Solid motion batches store the same linear light response and a separate factor for the selection highlight. Photo projection retains its per-fragment blend. The drawing resolutions, camera steps, lighting and inspection detail settings are unchanged.

The benchmark adds `--require-smooth`. It runs a full minute, requires 30 FPS in each 10-second window and checks the time to first draw, every inter-frame gap and the tail of the run against 100 ms. It also checks idle rendering and restoration of full resolution. The in-browser test includes the edges of the measured minute in its gap report. See the [Phase 5 results](../development/PHASE_5_CHECKLIST.md#checkpoint-042-verification) and [offline instructions](../development/README.md#offline-laptop-test).

## Processor

Open **Internal parts → Open 3D → Processor → Isolate selection**. Tilt the die to inspect the solder mask, fanned traces and plated vias. Choose **Underside** and tilt again to see the rounded contacts. The [illustrative finish](../assets/blender/CREDITS.md#processor-surfaces--checkpoint-042) follows the existing package layout. No original portrait pixels or identifying labels are committed.

## Verification

The build, type check and 19 unit tests passed. In Chromium 156 with SwiftShader the two 042 model-only runs averaged 21.4 and 28.0 FPS. Neither sustained 30 FPS without hitches. The repeat recorded 87 inter-frame gaps over 100 ms, with a maximum of 363.7 ms. The portrait averaged 22.1 FPS. The default viewer settings are unchanged. An explicit CPU compositor diagnostic also missed the target. Cloud timing varied substantially, including on the unmodified 041 build. Retest on the physical E41-55 before closing Phase 5.

All six targeted browser checks passed. The desktop portrait case first timed out waiting for the model to load and passed unchanged on retry. Both offline bundles were exercised without network access. The model-only in-browser test recorded 78 gaps above 100 ms and a longest gap of 2,992 ms. The private bundle loaded all seven crops. Its JPEG, HTML and captures remain outside Git.
