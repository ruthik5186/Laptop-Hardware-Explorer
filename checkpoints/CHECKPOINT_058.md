# Checkpoint 058 — Power and data flow simulations

2026-12-27 UTC · Branch `work` · Follows [057](CHECKPOINT_057.md) at `f45a7de`.

The owner approved Phase 6 and accepted the desktop screen-reader check as a follow-up. The [closed checklist](../development/PHASE_6_CHECKLIST.md) retains the spoken announcement procedure. Chromium accessibility tree results cover exposed text and focus. Actual speech remains unverified.

## Phase 7 begins

Open **Simulations** in Beginner or Engineering mode. Use **Next step** or **Play**. Each automatic step takes four seconds for reading. Playback stops at decisions and outcomes. Changing mode keeps the path and playback state. Backtracking removes the discarded branch. Reset clears the transcript history and returns to the first step paused.

| Route | Experiment | Evidence and limits |
| --- | --- | --- |
| `#/simulate/power` | Compare an attached adapter, battery operation after unplugging and loss of both sources. Follow regulation to CPU and RAM. | [Power map C02](../research/POWER_AND_DATA_FLOW.md) and [charging examples](../research/BOARD_POWER_AND_CHARGING.md). The 45 W adapter label gives a rating. Board wiring, switching thresholds and rail sequence remain unknown. |
| `#/simulate/data` | Request eight 512-byte logical sectors from the Toshiba MQ04ABF100. Compare DMA transfer and successful completion with a read error. | [Storage paths](../research/STORAGE_PATHS.md) and [drive ratings](../research/TOSHIBA_MQ04ABF100.md). Non-queued AHCI is an example. The installed controller mode and real transfer timing remain unknown. |

Both simulations use the existing lab diagrams, keyboard controls, evidence links and self-checks. They run without the viewer or device access. [Scenario definitions](../src/domain/flows.ts)

## Verification

TypeScript, the production build and 46 unit tests passed. Across two runs, 18 existing lab and navigation checks and four simulation checks passed in Chromium at desktop and 360 px widths. The first simulation run advanced the virtual clock across multiple renders. The rerun verified each intermediate step before advancing again.

Run `npm run build`, `npm test` and `npm run test:e2e -- simulations.spec.ts labs.spec.ts shell.spec.ts`. The [simulation checks](../tests/e2e/simulations.spec.ts) advance a controlled browser clock one step at a time to verify pause, decisions, faults, mode switches, recovery and timer cancellation.

## Continue

Connect power availability to POST, UEFI boot selection and Windows startup. Include an unavailable boot option and keep the original guided lab usable. Thermal and diagnostic simulations follow. [Phase 7 checklist](../development/PHASE_7_CHECKLIST.md)
