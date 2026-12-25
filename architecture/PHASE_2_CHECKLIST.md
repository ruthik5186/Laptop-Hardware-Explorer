# Phase 2 checklist and development roadmap

**Closed · approved at checkpoint 026** · [Phase 1 accepted](../research/PHASE_1_CHECKLIST.md#review-decision)

## Architecture and component database

- [x] Map all eleven modules in [technical architecture](TECHNICAL_ARCHITECTURE.md) to inputs, responsibilities and fallback behavior.
- [x] Allocate route, session and rendering state. Document dependencies, proposed folders and measurable performance budgets.
- [x] Draft the [record model](COMPONENT_DATABASE.md), versioned schema and representative fixture.
- [x] Check eight records, four directed relationships, source IDs and invalid example mutations against the draft constraints.
- [x] Complete the [inventory coverage matrix](ASSEMBLY_COVERAGE.md) for 55 records. Every Phase 1 assembly must have a record or documented deferral. Separate optional upgrades and installed hardware.
- [x] Define 59 properties and units, owner-text evidence handling and conflict history in [v2](COMPONENT_DATABASE.md). Validate 127 claims, 14 relationships and [13 test cases](catalog.cases.json).
- [x] Define paired Beginner and Engineering objectives, transcripts, choices and self-checks in [three learning modules](learning.json).
- [x] Walk through all eight [scenario paths](LEARNING_AND_SIMULATION.md) for memory reads, startup and thermal faults in both modes.
- [x] Map ten focus components to six isolated-study reservations and four diagram-only bindings. Require text fallback and block unverified placement.
- [x] Validate the [schema](learning.schema.json), references, reachable steps and 16 mode/path combinations with [offline checks](check_learning.py). Reject 12 invalid mutations.
- [x] The owner approved the Phase 2 architecture and design on 25 December 2026. [Checkpoint 026](../checkpoints/CHECKPOINT_026.md) records the decision.

## Development roadmap

| Phase | Measurable exit |
|---|---|
| 1 · Research | Closed at 023 with six exit checks met. Evidence gaps remain explicit |
| 2 · Architecture | Closed at 026 with owner approval recorded |
| 3 · UX | Desktop and mobile wireframes cover selection, both learning modes, simulation, errors and 2D fallback. Walk through each by keyboard |
| 4 · Setup | Reproducible install, strict type check, schema and graph tests, Vitest, Playwright smoke test and Vite production build pass under the Pages base |
| 5 · Viewer | Orbit, selection, explode and reset work with stable IDs. Confirm 2D parity, model budgets and idle rendering behavior |
| 6 · Laboratories | Each approved assembly is reachable, cited and explained at both levels. No orphan lessons or inaccessible controls |
| 7 · Simulations | Power, data, startup, thermal and diagnostic scenarios pass repeatable step, pause, fault where applicable and reset tests |
| 8 · Release | Pass production, accessibility and performance checks against the architecture targets. Verify direct route reloads and asset paths on Pages |

Review each major module before advancing. This roadmap records targets, not passing runtime tests.
