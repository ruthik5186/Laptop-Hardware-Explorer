# Checkpoint 030 — Internal assembly studies and viewer optimization

2026-12-25 UTC · Branch `work` · Follows [029](CHECKPOINT_029.md) at `632e5f1`.

Phase 5 continues. Open `#/viewer` and select **Internal parts**. The processor, memory, hard drive, fan, heatsink and heatpipe have diagram and 3D representations. Their detached arrangement preserves the accepted placement limits. The viewer supports lift, isolation, selection, orbit, zoom and reset.

The revised Blender exterior is 449,244 bytes, down from 1,847,896. The internal study adds 281,408 bytes on demand. TypeScript, production build, Vitest and eight Chromium checks passed. The optional scene bundle still triggers Vite’s chunk-size warning.

The [Phase 5 checklist](../development/PHASE_5_CHECKLIST.md) records the asset inventory, provenance and local software-rendering measurement. Next verify orbit performance on the Lenovo, repeated GPU cleanup and physical touch interaction.
