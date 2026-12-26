# Checkpoint 040 — First orbit and cooling assembly

2026-12-26 UTC · Branch `work` · Follows [039](CHECKPOINT_039.md) at `ebb7106`.

## Frame pacing

The first draw of a model or new photo now prepares motion buffers and shaders in a one-pixel scissor region. The viewer restores the previous scissor and clear settings before the normal draw in the same frame. This brings some work forward into loading. The previous shader compilation step alone could still leave the geometry upload for the first interaction. The benchmark records the largest gap starting in the first second and counts later gaps over 100 ms separately.

The motion and inspection resolutions, photo strength, texture sampling, detail settings and lighting are unchanged. See the [Phase 5 measurements](../development/PHASE_5_CHECKLIST.md#checkpoint-040-verification) and [offline instructions](../development/README.md#offline-laptop-test). Testing on the physical E41-55 remains open.

## Inspection

Choose **Internal parts → Open 3D → Isolate selection**. Inspect **Fan** from a low angle for the raised intake edge, bearing cap and hub ridge. Switch to **RTC battery** to see the rolled rim and retaining springs. These are [illustrative details](../assets/blender/CREDITS.md#fan-and-cell-finishes--checkpoint-040). The model contains 42,288 triangles and five embedded images in 3,138,064 bytes. The private copy keeps the seven additional crops local.

## Results

Both Cloud runs exceeded 30 FPS in every 10-second window. The portrait averaged 50.3 FPS and the model alone averaged 49.7 FPS. The first-second model-only maximum was 52.4 ms, compared with the 250.6 ms gap near the start of 039. Over the full minute, peak gaps were shorter in both modes. The model-only count over 100 ms increased from 7 to 16. The portrait count stayed at 11. Later stalls remain a Phase 5 issue.

The production build, type check and 14 unit tests passed. The private viewer loaded seven local crops offline. Full photo strength exposes the limited source resolution when magnifying the cell. Lower **Photo strength** to see the underlying metal finish more clearly.

Six targeted desktop and mobile-width browser tests passed. They cover GPU resource reuse, photo projection, isolated inspection, the warm-up scissor and its restoration, crop extraction and orbit cancellation.
