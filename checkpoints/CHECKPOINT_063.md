# Checkpoint 063 — 3D delivery, accessibility and Pages preparation

2026-12-28 UTC · Branch `work` · Follows [062](CHECKPOINT_062.md) at `f9c8574`.

## Loading and rendering

[Vite](../vite.config.ts) emits two additional lossless gzip assets during production builds. The [viewer](../src/features/viewer/Scene.tsx) requests the selected model only after 3D activation. The binary suffix prevents the preview server from automatically unpacking the file before browser decompression. The original GLBs remain available for unsupported browsers, failed downloads and offline use. Cancelling the view aborts the request.

| Asset | Original bytes | Packed bytes | Reduction |
| --- | ---: | ---: | ---: |
| Exterior | 1,270,224 | 792,335 | 37.6% |
| Internal studies | 3,138,064 | 863,274 | 72.5% |

These are model file sizes before any server compression. Both decoded copies match the originals byte for byte. The HDR environment and shader work remain unchanged. The deferred scene script still triggers Vite’s size warning at about 277 kB gzip. The model savings do not establish an FPS gain.

The 10-second model-only orbit used Chromium 156 and SwiftShader at 1366 × 768. Standalone runs before and after the change measured 59.9 median FPS in both cases. Average frame counts fell from 57.0 to 54.3 FPS. The final run had two gaps over 100 ms, the longest 140.8 ms. A run overlapping automated tests reached only 27.0 FPS on average. The final buffer returned from 285 to 635 px and idle draws were zero before and after motion. These short software-rendered runs do not establish sustained performance or a physical GPU result.

## Accessibility and regressions

Shift and the arrow keys pan an isolated part. The canvas focus ring stays within the viewport. Losing WebGL while focused inside the disappearing viewer controls transfers focus to **Retry 3D**. The fallback diagram retains the selection. The forced-color test exposed low-contrast text against a white canvas. The stylesheet now uses the system palette in that mode.

The [previous CI run](https://github.com/ruthik5186/Laptop-Hardware-Explorer/actions/runs/52324527452) recorded the temporary 228 px and 111 px motion buffers as the full-size baselines. The portrait test now waits for full resolution after alignment before checking the orbit reduction and restoration.

Across local runs, 102 distinct Chromium checks passed. The main run passed 98 of 100. The two forced-color failures passed on the corrected clean build alongside two new visibility checks. Both revised portrait checks also passed. The visibility tests inject a visibility change during the orbit and idle measurements. They verify interruption handling, not OS-level background behavior.

## Release preparation

A separate `npm ci` installation built the app and passed all 54 unit tests. The [package check](../scripts/check-pages.mjs) accepted the clean output and rejected an extra HTML file in a temporary copy. Both workflows passed actionlint 1.7.7. The [manual workflow](../.github/workflows/pages.yml) requires a deliberate publish selection. It checks the output before uploading and compares the live HTML digest with the tested build before hosted checks.

The project URL returned HTTP 404 during preparation. No publishing, repository visibility change or Pages configuration change was requested or performed. See the [release procedure](../development/PAGES_RELEASE.md) and [Phase 8 checklist](../development/PHASE_8_CHECKLIST.md). Physical E41-55 measurements, native touch, spoken desktop screen-reader behavior and live deployment verification remain open.
