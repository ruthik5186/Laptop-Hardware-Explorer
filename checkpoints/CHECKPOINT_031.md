# Checkpoint 031 — Photo textures and viewer stability

2026-12-25 UTC · Branch `work` · Follows [030](CHECKPOINT_030.md) at `2031d06`.

Phase 5 continues. Open **Laptop viewer → Open 3D** for the revised exterior. Choose **Internal parts → Memory → Isolate selection** to inspect the board surfaces. Orbit or zoom and let the camera settle for full detail.

The Blender models use raised keys, photographic legends, a reflective display, textured memory, processor contacts, drive hardware and curved copper tubing. A studio HDR capture lights both models. The [reference photographs](../assets/blender/CREDITS.md) show a Lenovo desktop keyboard and Micron memory. The installed RAM is Samsung. The E41-55 geometry and detached parts remain illustrative. A faithful reconstruction needs matching views, dimensions and evidence of placement.

Switching models keeps one renderer and releases the previous model's geometry, materials, textures and decoded bitmaps. The viewer checks WebGL before loading assets, cancels obsolete requests and retains the diagram on failure.

TypeScript, the production build, two unit tests and twelve Chromium checks passed. The optional scene bundle still triggers a size warning. Adaptive resolution improved the software orbit from 11.1 to 16.7 FPS with the new assets. The target is 30 FPS on the Lenovo.

The [Phase 5 checklist](../development/PHASE_5_CHECKLIST.md) records asset sizes, the orbit measurement and WebGL cleanup checks. Next verify sustained performance and GPU memory on the Lenovo, test physical touch gestures and source matching hardware references.
