# Checkpoint 060 — CPU heat and cooling

2026-12-28 UTC · Branch `work` · Follows [059](CHECKPOINT_059.md) at `f6fe066`.

Open **Simulations → CPU heat and cooling** at `#/simulate/thermal`. Select light or heavy CPU work, good or poor thermal contact, then clear or restricted airflow. The fan spins in both airflow examples. Step back to change a choice, or reset to the light, good-contact, clear-airflow reference. The original guided lesson remains at `#/lab/thermal-fault`.

Beginner follows heat through the CPU contact, heatpipe, heatsink fins and moving air. Engineering shows the resistance calculation. Both modes preserve the current path and show the same readings, reference marks, component focus and self-check.

## How to compare the results

At fixed room temperature, compare the following heavy-workload examples. Each pair gives the CPU and fin rise above ambient in illustrative points.

| Contact | Airflow | CPU | Fins | What changes |
| --- | --- | ---: | ---: | --- |
| Good | Clear | 4 | 2 | Reference |
| Poor | Clear | 8 | 2 | The CPU needs a larger temperature difference to transfer the same heat. |
| Good | Restricted | 8 | 6 | Both temperatures rise as air removes heat less effectively. |
| Poor | Restricted | 12 | 6 | Both effects contribute to CPU heating. |

The [model](../src/domain/thermal.ts) assumes steady state and one heat path. Light and heavy inputs are 1 and 2. The CPU-to-fin and fin-to-air resistances each start at 1. Poor contact sets the first to 3 and restricted flow sets the second to 3. These dimensionless choices make the effects easy to compare. Fin rise equals input times air-side resistance. CPU rise adds input times CPU-to-fin resistance.

This example excludes heat escaping through the board, thermal storage, automatic fan changes and throttling. It cannot predict E41-55 temperatures, fan speeds or fault thresholds. [Thermal foundations N14](../research/PROTOCOL_AND_POWER_FOUNDATIONS.md) · [Cooling evidence J01–J03](../research/EVIDENCE_TABLE.md)

## Verification and next work

TypeScript, production build and 49 unit tests passed. All 16 targeted Chromium checks passed at desktop and 360 px widths across the four simulations and the original thermal lesson. [Model tests](../tests/thermal.test.ts) cover all eight combinations. [Keyboard tests](../tests/e2e/thermal.spec.ts) check pause, decision stops, paired faults, mode changes, backtracking, transcript updates and reset in both modes.

Next, develop diagnostic scenarios with safe observations and alternative explanations for each symptom. [Phase 7 checklist](../development/PHASE_7_CHECKLIST.md)
