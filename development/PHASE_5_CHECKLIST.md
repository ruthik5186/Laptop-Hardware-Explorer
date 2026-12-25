# Phase 5 · 3D laptop viewer

**In progress · checkpoint 029**

- [x] Create a Blender exterior study with four named assemblies. Verify the GLB fits the 3 MiB and 100k triangle budgets.
- [x] Load the viewer on request and render on demand. Provide orbit, zoom, selection, explosion and reset.
- [x] Share selection between the diagram, buttons and 3D study. Exercise recovery from missing assets and context loss on desktop and mobile widths.
- [ ] Measure the 10-second orbit at 1366 × 768 on the target laptop. Record idle frames, GPU resource cleanup after repeated openings and touch behavior on a physical device.
- [ ] Review visual fidelity and available placement evidence before expanding the viewer to internals.

## Overview asset

Run `npm run dev` and choose **Laptop viewer → Open 3D**. The route is `#/viewer`. The default diagram keeps the component controls available without WebGL. Use the arrow keys and plus/minus on the focused canvas, or drag and pinch. The explode slider uses absolute offsets. Reset restores the camera and assembly positions while keeping the selected part.

[Blender source](../assets/blender/overview.py) exports [overview.glb](../public/models/overview.glb) in metres. Rebuild at the repository root with Blender 4.3 using `blender --background --python-exit-code 1 --python assets/blender/overview.py`. The overview contains 25,932 triangles, 1,847,896 bytes and zero image textures. The initial JS bundle measured about 114 kB gzip. Vite flags the optional Three.js chunk at approximately 990 kB minified.

The four exterior groups use catalog IDs for selection. The form, key layout, screen artwork, dimensions and separation distances are illustrative. The display identity comes from U07, the keyboard and enclosure descriptions from F07 and F09, and the touchpad description from J08. The diagram and model make no internal placement or disassembly claims. [Evidence register](../research/EVIDENCE_TABLE.md)

[Setup and verification](README.md) · [Roadmap](../architecture/PHASE_2_CHECKLIST.md#development-roadmap)
