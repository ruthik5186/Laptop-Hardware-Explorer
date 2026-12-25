# Checkpoint 033 — Photographic surfaces and motherboard inspection

2026-12-25 UTC · Branch `work` · Follows [032](CHECKPOINT_032.md) at `e0b4a5c`.

Phase 5 continues. Under **Laptop viewer → Internal parts → Open 3D**, select **System board → Isolate selection**. The power stages, ribbon connector and edge ports have dedicated camera views. Try **Fan** for the impeller or **Hard drive → Underside** for the controller. The Blender source now differentiates metal, ceramic, glass and polymer finishes.

## Photography and accuracy

Four [licensed crops](../assets/blender/CREDITS.md#hardware-surface-photographs--checkpoint-033) add real ThinkPad X230 board and drive detail and E335 fan surfaces. The installed drive is a Toshiba MQ04ABF100. These photographs do not establish the markings, circuitry or positions on the owner's E41-55. The service layout remains approximate and the original D08 photo remains unavailable.

**Compare an interior photograph** now supports zoom and horizontal and vertical offsets. The file stays local. Use **Center photo** to undo alignment changes. No personal image is included.

## Rendering and verification

The viewer now uses cheaper shading while orbiting and returns to full materials when stationary. It shares the textures across both modes. Local photo comparison retains its own shader. The [Phase 5 checklist](../development/PHASE_5_CHECKLIST.md) records the model sizes, controls and reproducible benchmark.

Blender 4.3.2 export, TypeScript, the production build, three unit tests and fourteen Chromium checks passed. Two initial model-loading checks exceeded five seconds with concurrent software rendering. The rerun allowed fifteen seconds for readiness and verified canvas visibility after loading. The optional scene bundle still triggers a Vite size warning.

On the same software harness, median orbit speed rose from 7.2 to 18.9 FPS. The new benchmark reported 28.0 median and 19.9 average FPS. The 30 FPS goal remains open.

The next checks are comparison against a matching interior photograph and a measured orbit, GPU memory and touch test on physical hardware.
