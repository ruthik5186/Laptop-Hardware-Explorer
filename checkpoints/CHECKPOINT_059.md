# Checkpoint 059 — Power-on to Windows startup

2026-12-28 UTC · Branch `work` · Follows [058](CHECKPOINT_058.md) at `1fd8522`.

Open **Simulations → Power-on to Windows startup** (`#/simulate/startup`) or continue from either successful supply path in **Power flow**. The link preserves the learning mode and starts a fresh run. Loss of both sources ends the power simulation. The original guided lesson remains at `#/lab/startup`.

## Outcomes

| Decision | Last milestone | Interpretation |
| --- | --- | --- |
| POST halts | Firmware hardware checks | Boot selection has yet to run. The cause remains unknown. |
| POST completes without a usable boot option | UEFI selection | Windows Boot Manager never runs. The drive could still work. |
| POST completes and UEFI resolves the boot option | Windows kernel initialization | Boot Manager selects the OS loader, which prepares drivers and the kernel and exits boot services. The example ends before sign-in. |

Beginner explains each handoff in everyday language. Engineering identifies the EFI programs, Boot Configuration Data and ExitBootServices(). Both modes use the same decisions, component highlights, evidence references and transcript history.

This example assumes stable supplies and a full Windows 10 boot. It excludes Fast Startup and resume. The exact rail sequence, POST diagnostics, boot entries, partitions and durations remain unverified. See [power maps C02–C03](../research/POWER_AND_DATA_FLOW.md), [firmware B01–B06](../research/MOTHERBOARD_AND_FIRMWARE.md) and [fault isolation K01–K04](../research/HARDWARE_DIAGNOSTICS.md).

## Verification and next work

TypeScript and production build passed. All 47 unit tests and 12 targeted Chromium checks passed at desktop and 360 px widths. The [startup tests](../tests/e2e/startup.spec.ts) cover keyboard navigation, power availability, both stopping points, successful playback, pause, backtracking, mode changes, transcript history and reset. Regression checks covered the original startup lesson and power and data simulations.

Run `npm run build`, `npm test` and `npm run test:e2e -- startup.spec.ts simulations.spec.ts labs.spec.ts --grep 'startup|Power flow|Data flow'`.

Phase 7 remains open. Next compare relative heat levels under different loads, poor thermal contact and restricted airflow. [Phase 7 checklist](../development/PHASE_7_CHECKLIST.md) · [Desktop screen-reader follow-up](../development/PHASE_6_CHECKLIST.md)
