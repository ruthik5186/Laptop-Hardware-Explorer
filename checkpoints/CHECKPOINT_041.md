# Checkpoint 041 — Sustained orbits and machined metal

2026-12-26 UTC · Branch `work` · Follows [040](CHECKPOINT_040.md) at `46228e6`.

## Repeated views

The motion renderer stores up to 32 recent triangle lists per filtered assembly batch. The initial warm-up fills these lists for the opening camera elevation when its orbit fits the cache. Reusing a list changes the draw offset without rewriting the index buffer. The complete original list stays available for transparent views. For common orbit radii, the camera positions are grouped into angular sectors. The list includes every triangle that might face the camera anywhere inside the corresponding sphere. WebGL still culls individual back faces. For wider orbits the viewer falls back to local 9 mm regions.

The moving assembly uses WebGL2 fences to track up to two outstanding draws. When both slots are occupied, the renderer checks the oldest fence with zero wait time. If the GPU is still busy, it retries on the next animation frame with the latest camera position. This can coalesce intermediate inputs. Only submitted draws contribute to the benchmark. Ending motion releases the remaining fences and restores normal full-resolution inspection.

This trades bounded extra index storage for fewer CPU scans and GPU uploads. The cache shares the existing vertices and materials. It is released with its geometry. Rendering resolution, lighting, texture sampling, camera step and motion detail settings are unchanged.

## Inspection

Choose **Internal parts → Open 3D → Isolate selection**. Select **Heatpipe**, **Heatsink** or **Hard drive**. Tilt the component to move the studio reflection across the grain. Reduce **Photo strength** to inspect the metal under the reference image.

The [machining texture](../assets/blender/CREDITS.md#machined-surfaces--checkpoint-041) adds directional surface relief and varied roughness to the inspection materials. It is generated locally and shared within a loaded scene. The GLB retains its five embedded images, 42,288 triangles and 3,138,064 bytes. The user's photo stays out of Git.

## Verification

See the [Phase 5 measurements](../development/PHASE_5_CHECKLIST.md#checkpoint-041-verification) and [offline laptop procedure](../development/README.md#offline-laptop-test). Physical E41-55 verification remains open.

On Cloud Chromium with SwiftShader and the default compositor at 1366 × 768, the portrait run averaged 46.4 FPS with a minimum interval of 40.7 FPS. Its longest gap was 93.9 ms. The assembly alone averaged 49.7 FPS with a minimum interval of 38.3 FPS. Its longest gap was 157.7 ms. Later stalls over 100 ms fell from 94 to zero with the portrait and from 66 to three without it compared with the fresh 040 runs. Load varies across sessions. These results are specific to this Cloud environment.

The production build, type check and 18 unit tests passed. Tests exercised repeated top and tilted orbits, cache replacement, visibility and two-sided rendering. The private viewer uses the original portrait locally. Offline captures, the private HTML and the JPEG stay outside Git.

Six targeted desktop and mobile-width browser checks passed, including fence cleanup on orbit cancellation. The desktop resource-recycling test initially exceeded the five-second wait for full resolution during model swaps. It passed unchanged on retry. The mobile-width case passed on the first run. Watch for slow restoration on the physical laptop.
