# Phase 8 · Testing, performance optimization and deployment

**In progress · [checkpoint 062](../checkpoints/CHECKPOINT_062.md)**

## Local production build

- [x] Record Phase 7 approval and close the [simulation checklist](PHASE_7_CHECKLIST.md).
- [x] Build with Node 24 and strict TypeScript. Run the unit suite.
- [x] Add [production release checks](../tests/e2e/release.spec.ts) to the existing Playwright suite. Verify the initial 2D JavaScript budget, deferred model loading, overview size, geometry and texture dimensions.
- [x] Verify both GLB files and the studio environment under the project base. Keep the private offline HTML and personal photograph outside the deployment directory.
- [x] Replace the nested complementary landmark with a section named for the current assembly list.
- [x] Reload ten representative routes at desktop and 360 px widths with WebGL unavailable and reduced motion enabled. Check headings, overflow, mode retention and axe-core results.
- [x] Run all 94 Chromium checks across desktop and mobile widths, including viewer recovery and texture cleanup. Verify the corrected motherboard heading assertion at both widths.

## Remaining release checks

- [ ] Check keyboard and touch behavior on target devices. Retain the [desktop screen-reader follow-up](PHASE_6_CHECKLIST.md#follow-up-after-closure) and record actual speech separately from automated checks.
- [ ] Measure the release candidate on the E41-55. Record browser, power mode, viewport, renderer and median FPS over a 10-second orbit at 1366 × 768. Target at least 30 FPS. Recheck idle behavior, hidden-tab suspension and cleanup. Use [earlier measurements](../checkpoints/CHECKPOINT_051.md) as historical evidence.
- [ ] Review the deferred 3D bundle and optimize any measured bottlenecks. Repeat affected performance checks.
- [ ] Verify a clean CI build, review asset provenance and visibility, and deploy only the approved production output to GitHub Pages.
- [ ] Run hosted route, asset and accessibility checks. Confirm the deployed revision, open both 3D assemblies and verify fallback on the live site.
- [ ] Record final release results, unresolved limitations and owner review.

## Reproduce

Use Node from `.nvmrc`. Run `npm ci`, `npm test`, `npm run build` and `npx playwright install chromium`. Run `npm run test:e2e -- release.spec.ts` for the release checks or `npm run test:e2e` for all browser tests. Set `LAPTOP_CHROMIUM` to a managed Chromium executable when needed.

After deployment, run `LAPTOP_VERIFY_PAGES=1 npm run test:e2e` in a POSIX shell. This selects only the six release tests, skips the local preview server and targets [the project site](https://ruthik5186.github.io/Laptop-Hardware-Explorer/). It does not publish files.

[Approved roadmap](../architecture/PHASE_2_CHECKLIST.md#development-roadmap) · [Acceptance budgets](../architecture/TECHNICAL_ARCHITECTURE.md#proposed-acceptance-budgets)
