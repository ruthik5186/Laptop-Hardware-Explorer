# Checkpoint 046 — Software rendering and battery wrap

2026-12-26 UTC · Branch `work` · Follows [045](CHECKPOINT_045.md) at `33d6eb8`.

## Motion

For single-sample SwiftShader and llvmpipe, large solid motion batches get one more visibility check after the existing face and cover tests. The projection uses the actual WebGL viewport. When all three vertices lie strictly between adjacent pixel-centre rows, columns or diagonals, the triangle cannot cover a sample. Guard bands retain borderline cases. The viewer preserves triangle order and rotates among three temporary ranges outside the existing cache.

The filter stays off for multisampling, unknown renderers, hardware GPUs, oversized or offset viewports and isolated inspection. No label, material crop, light, zoom step or drawing resolution was removed. Inspection still uses the original geometry.

## Battery

Choose **Internal parts → Open 3D → Main battery → Isolate selection**. Tilt the pack under the studio lights to see the [film texture](../assets/blender/CREDITS.md#battery-film--checkpoint-046). The folds fade towards the centre. The printed label retains its original UVs. Both GLBs are unchanged. The owner's photograph and private viewer stay outside Git.

## Verification

See the [Phase 5 checklist](../development/PHASE_5_CHECKLIST.md#checkpoint-046-verification) and [offline laptop test](../development/README.md#offline-laptop-test).

The production build, type check and 33 unit tests passed. The offline comparison found identical RGBA output at 48 camera positions in each mode. Average submitted triangles fell by 46% for the model and 50% for the portrait. A separate drive cutaway capture matched 045 byte for byte.

The strict one-minute tests failed. The model averaged 19.9 FPS compared with 15.0 FPS for the fresh 045 run. The longest model gap fell from 1,472.3 ms to 431.1 ms. The owner portrait averaged 15.1 FPS with a 413.8 ms maximum gap. Both returned to full resolution with zero idle draws. Sustained 30 FPS, elimination of hitches and verification on the physical E41-55 remain open.

Six Chromium checks passed with extended timeouts at desktop and 360 px widths. They covered local photo projection, two-sided inspection, the seven-crop preset, orbit cancellation and system board selection with the main battery hidden.
