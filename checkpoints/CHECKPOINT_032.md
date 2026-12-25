# Checkpoint 032 — E41-55 service layout and photo inspection

2026-12-25 UTC · Branch `work` · Follows [031](CHECKPOINT_031.md) at `43cd18e`.

Phase 5 continues. Choose **Laptop viewer → Internal parts → Open 3D → Top view**. The speaker edge is at the top and the port bank is on the right. Ten selectable groups now share a chassis, including the board, main battery, WLAN and RTC assemblies. The exterior has revised dimensions, connector details and two touchpad buttons.

Choose **Processor → Isolate selection → Underside** to see the package contacts. Each selection is fitted to the viewer. Right-drag to pan while isolated. Reset restores the assembly. **Compare an interior photograph** projects a locally chosen image onto upward-facing surfaces with adjustable strength. The photo remains local and clears on reset.

## Evidence and limits

[Lenovo references and placement notes](../assets/blender/CREDITS.md) document the product gallery, PSREF dimensions and manual figures. Layout is approximate at the platform level. The original D08 image was unavailable. The viewer still uses a Micron memory photograph and desktop keyboard legends. A photo-accurate replica requires matching E41-55 photographs and validation of the board, cooling path and connectors. The local projection is an alignment aid.

## Verification

Blender 4.3.2 exported both GLBs. TypeScript, production build, three unit tests and fourteen Chromium checks passed. The layout test checks root transforms, chassis bounds and diagram markers. Desktop and mobile-width runs checked malformed images, visible projection changes using a local test JPEG, no outgoing HTTP requests during comparison, inspection controls, fallback and WebGL cleanup. Vite still warns about the optional scene bundle.

The [checklist](../development/PHASE_5_CHECKLIST.md) records transfer sizes and software orbit results. Next validate against a cropped overhead photograph, improve interactive rendering and check GPU memory and touch on physical hardware.
