# Checkpoint 051 — Physical benchmark and resource checks

2026-12-27 UTC · Branch `work` · Follows [050](CHECKPOINT_050.md) at `b6b3ee1`.

## Physical result

The owner’s screenshot confirms a pass on the E41-55 with all nine private textures. All six ten-second intervals measured **60.0 FPS** at a 1366 × 641 browser viewport with AMD Radeon Graphics via ANGLE and Direct3D 11. The 99th percentile frame gap was at most 19 ms. The longest frame gap and longest browser callback gap were both 40 ms, with zero gaps over 100 ms in either category. This verifies the 050 photographic orbit. The previous 047 model-only pass remains separate.

## Stability and resource checks

The new **Check idle resources** control waits two seconds, then compares render counters and resource counts over five seconds. The [checklist](../development/PHASE_5_CHECKLIST.md#checkpoint-051-verification) records the measurements. The check is available alongside **Test 30 FPS** in the assembled internal view. A hidden tab or resized window interrupts the sample.

The manual transition from full image to portrait crops retained cached shader bindings. Disposing stale material bindings and detaching obsolete maps before texture disposal fixed the transition. The new resource test with the original JPEG observed 22 → 23 → 31 → 22 live WebGL textures for baseline, full image, nine crops and removal. Three cycles passed at each width. Simulated touch drag and pinch changed the rendered image and returned to idle.

The production build, TypeScript and 42 unit tests passed. Ten targeted browser checks covered model swapping, context release, fallbacks, portrait loading and orbit cancellation. Two additional browser checks covered the resource fix. Both standalone bundles were built. The private bundle embeds the original JPEG and must stay local.

## Visual review

The review compared the model and nine-texture offline builds with the owner's 697 × 942 portrait. The speaker edge appears at the top of the plan and the port row at right after rotating the reference clockwise.

- **Cooling and battery.** The fan hub, shroud, copper route and battery footprint follow the photo. The portrait adds surface variation and printed detail. Photo shadows and highlights stay fixed while the virtual lighting moves. The harness and duct perimeter show slight overlap at close range.
- **Motherboard and memory.** The exposed board area and two sockets line up with the service view. The installed pair follows CPU-Z. Each module reuses one narrow sample from the loose DIMM. Repeated passives, contact pitch, labels and hidden routing are illustrations.
- **Storage.** The dark protective sheet matches the assembled bay. At full photo strength it also covers the isolated lid. Lower **Photo strength** to inspect the illustrated Toshiba label. The virtual cutaway cannot verify the real drive’s internals.
- **Limits.** A single portrait cannot verify depths, hidden faces or clearances. More angles and an exterior keyboard image would improve fidelity. No private image or offline bundle is committed.

## What remains

Phase 5 stays open. Run the [physical idle, GPU process memory and touch checks](../development/README.md#idle-and-memory-checks) before marking those items complete. Browser resource counts cannot establish driver memory reclamation on the owner's laptop.
