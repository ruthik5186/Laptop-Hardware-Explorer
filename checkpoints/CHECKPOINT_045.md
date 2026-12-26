# Checkpoint 045 — Orbit recovery and memory contacts

2026-12-26 UTC · Branch `work` · Follows [044](CHECKPOINT_044.md) at `b858115`.

## Orbit recovery

Checkpoint 044 could return to full inspection while a delayed frame still had camera input waiting. The viewer now keeps one deadline during motion. After 650 ms without input, it gives the browser a repaint opportunity and checks again after the frame callbacks. A suspended tab waits for frame delivery before restoring full detail. Closing or replacing the view cancels the pending work.

The viewer prepares a list of camera-dependent operations when the assembly changes. During orbit it visits the relevant motion batches and covered drive meshes. Lift offsets, the processor reveal and drive cutaway are applied when the list is built. The two-frame GPU queue, motion and inspection resolutions, camera steps and lighting remain unchanged.

## Inspection

Choose **Internal parts → Open 3D → Memory → Isolate selection → Top view**. Tilt the modules and zoom into the gold fingers. A [generated finish](../assets/blender/CREDITS.md#memory-contact-finish--checkpoint-045) puts fine insertion marks and a smoother band across both rows. The label artwork and contact geometry are unchanged. The owner portrait stays outside Git.

## Verification

The production build, type check and 28 unit tests passed. The new checks include a 3.5-second gap in browser callbacks, input arriving during recovery and contact registration on both memory rows. See the [timing results](../development/PHASE_5_CHECKLIST.md#checkpoint-045-verification) and [offline laptop procedure](../development/README.md#offline-laptop-test).

Six Chromium checks passed with extended waits on desktop and at 360 px. They covered local projection, two-sided inspection, the seven-crop preset, orbit cancellation and system board selection. Both offline builds were exercised. The drive cutaway capture matched 044 byte for byte.

**The performance regression remains open.** The 045 model averaged 10.5 FPS with 231 gaps over 100 ms, compared with 12.0 FPS and 220 gaps on a fresh 044 run. The portrait averaged 7.0 FPS with 233 gaps. Both 045 runs returned to full resolution with no idle clears. Cloud software rendering under substantial CPU contention did not sustain 30 FPS. No physical Lenovo measurement was available.
