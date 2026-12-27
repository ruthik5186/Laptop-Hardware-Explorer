# Checkpoint 056 — Visual bindings for the three labs

2026-12-27 UTC · Branch `work` · Follows [055](CHECKPOINT_055.md) at `91f128a`.

Phase 6 adds a functional schematic to Memory Read, Windows Startup and Thermal Fault. Each diagram highlights the primary component and the other active components from the approved scenario step. Text marks the focus alongside solid or dashed outlines. Mode changes update the labels and preserve the current step and branch. The diagrams show functional relationships and use the same ten component IDs as the learning contract.

The content and controls remain available through the transcript and component links. Keyboard transitions move focus to the step heading, and a polite live region includes the current explanation and component names. The visual nodes are excluded from the accessibility tree to avoid repeating the equivalent component list. The diagrams are static between steps. Labs require no WebGL or 3D assets.

The production build, TypeScript check and 44 unit tests passed. An axe-core 4.10.3 scan found no violations under the WCAG 2.0 A and AA and 2.1 AA rule tags on the three starting screens in both modes at 360 and 1280 px. It flagged decorative arrows for review. The rendered arrow foreground and background colors had a contrast ratio of 15.1:1.

All 34 targeted browser checks passed across the main run and the two rerun fallback checks. They covered all eight lesson paths, both learning modes, keyboard focus, accessible component names and the fallback under reduced motion and forced colors. The fallback also verified that no model asset was requested.

A manual check of speech announcements in a desktop screen reader remains open. Phase 6 remains open for that check and owner review. Isolated 3D links and automated playback remain follow-ups. [Updated checklist](../development/PHASE_6_CHECKLIST.md)
