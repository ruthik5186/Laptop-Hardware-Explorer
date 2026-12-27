# Checkpoint 057 — Lab announcement verification

2026-12-27 UTC · Branch `work` · Follows [056](CHECKPOINT_056.md) at `fec9213`.

The Memory Read regression test checks Chromium’s accessibility tree at desktop and 360 px mobile widths. It verifies that a polite, atomic live region exposes the current transcript and component names at the start, after taking the RAM branch, after switching to Engineering and after restarting. Keyboard focus moves to the new step heading after the branch and restart. The mode link retains focus when switching modes.

Run the focused check against the production build with `npm run build` followed by `npm run test:e2e -- labs.spec.ts --grep "live announcement"`. [Browser test](../tests/e2e/labs.spec.ts)

TypeScript and both focused Chromium checks passed. The results verify the text and live-region properties that Chromium exposes to assistive technology. The application behavior is unchanged in this checkpoint.

Desktop screen-reader speech remains an explicit follow-up. Verify that the selected screen reader announces the current instructions and component names after a branch, mode switch and restart without interrupting or repeating essential content. Capture the screen-reader version, browser and observed speech. Phase 6 remains open for owner review. [Phase 6 checklist](../development/PHASE_6_CHECKLIST.md)
