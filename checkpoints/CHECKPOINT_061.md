# Checkpoint 061 — Hardware diagnostic simulations

2026-12-28 UTC · Branch `work` · Follows [060](CHECKPOINT_060.md) at `70bdba9`.

Open **Simulations** and choose a case under **Hardware diagnostics**. Start with the symptom, review the available evidence and select one of two simulated observations. Use **Back one step** to compare the other outcome. Beginner explains the practical meaning. Engineering adds mechanisms and limits. Switching modes preserves the branch and self-check state.

| Route under `#/simulate/` | Compare these observations | What remains uncertain |
| --- | --- | --- |
| `diagnose-startup` | Firmware logo over HDMI or no indicators and no video | External video shows partial initialization. A dark screen alone cannot identify a board failure. |
| `diagnose-memory` | Repeated mismatches or one crashing app with clean tests | A mismatch may involve the module, connection or controller. A clean test can miss intermittent faults. |
| `diagnose-storage` | Slow reads during copying or recurring I/O errors | Workload, media and transport can all contribute. Preserve data before further testing. |
| `diagnose-heat` | Recovery as work ends or persistent heat during light work | Fan noise alone cannot distinguish restricted airflow and poor thermal contact. Avoid recreating overheating. |
| `diagnose-charging` | A pause at 97% after full charge or persistent low charge under light load | The shared guide describes a possible recharge policy. Actual thresholds and pack condition remain unknown. |

These [simulated cases](../src/domain/diagnostics.ts) use [diagnostic research K01 and K03–K06](../research/HARDWARE_DIAGNOSTICS.md). Component highlights identify candidates. No hardware scan, fault injection, repair or device diagnosis occurs.

## Verification

TypeScript and the production build passed. All 54 unit tests and 32 Chromium checks passed. The browser run covered all nine simulations at desktop and 360 px widths, including 20 checks of the five diagnostic cases across both modes.

Run `npm run build`, `npm test` and `npm run test:e2e -- diagnostics.spec.ts simulations.spec.ts startup.spec.ts thermal.spec.ts`. The [diagnostic browser tests](../tests/e2e/diagnostics.spec.ts) exercise pause, explicit observation selection, component focus, both outcomes, mode switching, answer visibility, transcript recovery and reset.

## Next

Review the nine simulations with the owner before closing Phase 7. The [desktop screen-reader follow-up](../development/PHASE_6_CHECKLIST.md) remains open. [Phase 7 checklist](../development/PHASE_7_CHECKLIST.md)
