# Checkpoint 062 — Release testing begins

2026-12-28 UTC · Branch `work` · Follows [061](CHECKPOINT_061.md) at `f042e1f`.

The owner approved all nine Phase 7 simulations. The [Phase 7 checklist](../development/PHASE_7_CHECKLIST.md) is closed. Phase 8 follows the [approved release roadmap](../architecture/PHASE_2_CHECKLIST.md#development-roadmap).

## Production baseline

Node 24.22.3, TypeScript and Vite produced the production build. All 54 unit tests passed. The [release suite](../tests/e2e/release.spec.ts) checks actual script requests from a cold Explore page through the 2D viewer, then separately checks project asset URLs. The test recompresses the JavaScript with Node gzip, so this is a reproducible size estimate independent of server compression.

| Check | Local result | Target |
| --- | ---: | ---: |
| Initial JavaScript, gzip | 138,023 bytes | ≤ 250 KiB |
| Model and HDR requests before 3D activation | 0 | 0 |
| Overview GLB before transfer compression | 1,270,224 bytes | ≤ 3 MiB |
| Overview triangles across mesh nodes | 7,404 | ≤ 100,000 |
| Embedded overview texture | 2048 × 1356 px | ≤ 2048 px per side |

Both GLBs and the HDR file loaded under the project base. The output directory contained the app HTML, generated JavaScript and CSS, and the three public model assets. The private offline HTML and owner photograph were excluded. Vite warned about the deferred 3D scene chunk at 1,034.91 kB minified. It loads on request and warrants separate profiling.

## Accessibility and routes

The first axe-core 4.10.3 scan flagged a complementary landmark inside main content on the viewer route. The assembly controls now use a section labelled by the current assembly heading. The automated checks use reduced motion and disable WebGL for the route scans. They check headings, retained Engineering mode where requested, horizontal overflow and browser errors on reload. All ten sampled routes passed at desktop and 360 px widths after the fix, with no axe violations reported in the 20 scans. Automated checks cannot confirm actual desktop screen-reader speech.

## Browser regression results

All 94 Chromium checks passed across split runs. The first 82 passed together. Ten of the remaining 12 viewer checks passed immediately. The motherboard navigation assertion matched both the page title and a subsection, so the [viewer test](../tests/e2e/viewer.spec.ts) now checks the exact level-one heading. Both widths passed on rerun.

With bundled test artwork and software WebGL, three load and removal cycles returned the live texture count from 31 to 22 each time at both widths. These tests cover browser resources and simulated touch. They cannot measure physical GPU memory or confirm native touch behavior.

## Deployment status

A request to the [expected project URL](https://ruthik5186.github.io/Laptop-Hardware-Explorer/) returned HTTP 404. Local production checks use the Pages project path. No public deployment was made. The hosted Playwright configuration selects the six release checks without starting a local server. Live results remain open.

Next, follow the [Phase 8 checklist](../development/PHASE_8_CHECKLIST.md) for device measurements, release review, deployment and live verification. The [earlier 60 FPS measurement](CHECKPOINT_051.md) covers a prior build and viewport.
