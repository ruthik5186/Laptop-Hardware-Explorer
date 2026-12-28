# Checkpoint 064 — GitHub Pages validation and release testing

2026-12-28 UTC · Branch `work` · Follows [063](CHECKPOINT_063.md) at `0eb2aa2`.

## Deployment status

The repository is public, `work` is the default branch and the evidence register is publicly reachable. [Checkpoint 063 CI](https://github.com/ruthik5186/Laptop-Hardware-Explorer/actions/runs/52325828803) passed. The [manual validation run](https://github.com/ruthik5186/Laptop-Hardware-Explorer/actions/runs/52326500906) also passed on that revision. Its publish input was false, so GitHub skipped deployment and hosted verification.

GitHub reported Pages disabled. The integration could dispatch Actions but GitHub denied creation of the Pages site with HTTP 403, “Resource not accessible by integration”. The [intended URL](https://ruthik5186.github.io/Laptop-Hardware-Explorer/) returned HTTP 404. No public deployment or live pass is recorded.

An administrator needs to choose **GitHub Actions** in [Settings → Pages → Build and deployment → Source](https://github.com/ruthik5186/Laptop-Hardware-Explorer/settings/pages). Then follow the [release procedure](../development/PAGES_RELEASE.md) to publish the reviewed revision and verify the HTML digest, ten hosted checks and site URL. Do not change repository visibility or publish the private offline build.

## Local verification

TypeScript, production build, the Pages artifact check, 56 unit tests and 18 targeted Chromium checks passed. The [accessibility test](../tests/e2e/accessibility.spec.ts) scanned 55 guides, three labs and nine simulations in both modes at desktop and 360 px widths. No axe violations or horizontal overflow appeared in the 268 initial states. This covers automated entry checks. Actual desktop speech and native touch remain open.

The [viewer release test](../tests/e2e/pages-viewer.spec.ts) loaded each compressed GLB, checked keyboard orbit, simulated context loss and verified selection in the 2D fallback. It now runs in the hosted suite as well. Local desktop preview timings were 3,215 ms from exterior activation to full-size canvas readiness and 2,051 ms when switching to the internal assembly. Local fetch durations were 18 and 14 ms. Five separate in-memory decompression samples yielded medians of 4.2 and 18.6 ms respectively. These checks include automation overhead and do not measure the public network or isolate GPU startup.

## Performance

A standalone 60-second model-only benchmark of the checkpoint 063 build in Chromium 156 with SwiftShader at 1366 × 768 averaged 57.7 FPS with a 59.9 FPS median. The six ten-second averages were 57.0, 56.4, 58.2, 58.1, 57.8 and 58.6 FPS. One 111 ms gap exceeded the smoothness target. Idle draws were zero before and after orbit. A separate run overlapping browser tests averaged 48.0 FPS with 12 gaps over 100 ms.

The updated viewer itself completed a separate one-minute run at the same resolution with SwiftShader. All six ten-second medians were 59.9 FPS. Interval averages ranged from 55.2 to 58.1 FPS. The viewer reported two gaps above 100 ms, with a 106 ms maximum. The subsequent five-second idle check recorded zero renders and stable counts of 107 geometries, 18 textures and 20 programs. These are renderer counts, not OS GPU memory measurements.

The viewer now reports the median of observed frame rates within each ten-second interval. It omits partial intervals across boundaries and retains the existing average-based sustained-rate test. Follow the [device procedure](../development/DEVICE_RELEASE_CHECKS.md) to record actual E41-55 performance and assistive technology behavior. [Phase 8 checklist](../development/PHASE_8_CHECKLIST.md)
