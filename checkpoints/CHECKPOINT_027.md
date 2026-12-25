# Checkpoint 027 — Clickable wireframe reviewed by keyboard

2026-12-25 UTC · Branch `work` · Follows [026](CHECKPOINT_026.md) at `8be05f1`.

The [clickable prototype](../design/prototype/README.md) implements the Phase 3 Explore, Lessons and Sources flows. Desktop and mobile share searchable components, Beginner and Engineering copy, three branching scenarios, transcripts and Diagram/List fallback. The prototype reads the approved Phase 2 data.

Chromium keyboard walkthroughs passed at 1366 px and 360 px. The source-return test exposed a focus restoration issue when switching modes on the sources page. The fix resolves the source control in the active mode and passes at both widths.

The [Phase 3 checklist](../design/PHASE_3_CHECKLIST.md) records completed prototype and keyboard work. Phase 3 is ready for design review.
