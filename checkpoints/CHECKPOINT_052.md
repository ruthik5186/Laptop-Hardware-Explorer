# Checkpoint 052 — Physical idle tests and Phase 5 readiness

2026-12-27 UTC · Branch `work` · Follows [051](CHECKPOINT_051.md) at `5c812ac`.

**Recommendation — ready for owner review.** The evidence supports the [Phase 5 roadmap exit criteria](../architecture/PHASE_2_CHECKLIST.md#development-roadmap). Phase 5 remains open for the owner's closure decision. Phase 6 has not started.

| Roadmap item | Evidence |
|---|---|
| Orbit, selection, explode and reset with stable IDs | The [viewer tests](../tests/e2e/viewer.spec.ts) exercise keyboard motion, selection, the explode slider, reset and fallback. The [manifest](../development/PHASE_5_CHECKLIST.md#asset-manifest--revision-051) maps each node to its component. |
| 2D parity | Diagram and 3D selections share IDs. The diagram remains usable after missing assets, absent WebGL and context loss. |
| Model budgets | Rechecked the unchanged GLBs. Exterior 1,270,224 bytes and 7,404 triangles. Internal 3,138,064 bytes and 42,288 triangles. Both fit 3 MiB and 100,000 triangles. Initial JavaScript is about 120 kB gzip. The optional 3D bundle still triggers Vite’s chunk warning. |
| Performance and idle behavior | The Lenovo sustained about 60 FPS in the [047 model](../development/PHASE_5_CHECKLIST.md#checkpoint-048-verification) and [050 photographic](../development/PHASE_5_CHECKLIST.md#checkpoint-051-verification) runs at a 1366 × 641 browser viewport. Both 051 physical idle checks passed. |

## Physical idle results

The owner provided two screenshots of **Check idle resources** on the Lenovo E41-55. Each measurement covered five seconds after the settling period.

| Mode | Renders | Geometries | Textures | Shader programs |
|---|---:|---:|---:|---:|
| Model | 0 | 107 → 107 | 18 → 18 | 20 → 20 |
| Nine textures | 0 | 107 → 107 | 27 → 27 | 20 → 20 |

The nine extra textures match the nine photo crops. Both physical tests reported 20 programs. The earlier cloud model run reported 18. Compare counts within each run. Neither screenshot measures driver allocations or sustained memory growth.

## Memory verification

[WebGL test and results](../development/PHASE_5_CHECKLIST.md#checkpoint-052-verification) · [Windows sampler and procedure](../development/README.md#windows-gpu-process-sampling)

The production build, TypeScript check, 42 unit tests and two targeted browser tests passed. At both widths all three photo cycles returned to the original 32,468,388 tracked texture bytes. The nine crops added 2,514,440 bytes compared with 3,499,344 for the full photograph.

This workspace runs Linux without a physical GPU device or the Lenovo's Windows counters. The PowerShell sampler was exercised with simulated counters under PowerShell 7.4.19. It checks the selected process identity, adds adapter values and stops on missing data or process replacement. Live Windows measurements remain open.

## Closure decision

Recommend carrying the Windows process readings, real touch gestures and additional photographic references as explicit follow-ups if the owner accepts them. The [visual review](CHECKPOINT_051.md#visual-review) still applies. The model estimates hidden parts and reuses one narrow RAM sample. Owner acceptance of these visual limits is pending. No private images, screenshots or offline bundles were committed. The 051 viewer remains current.
