# Checkpoint 054 — Cited Explore guides

2026-12-27 UTC · Branch `work` · Follows [053](CHECKPOINT_053.md) at `4305617`.

Phase 6 continues. Explore now offers seven guides on the existing component routes. The featured navigation groups them under CPU, RAM, Storage and Cooling. The cooling group covers the fan, heatpipe, heatsink and thermal interface separately.

| Guide | Evidence | Related lab |
|---|---|---|
| CPU | CPU-Z identification and cache readings, processor execution research | Memory read |
| RAM | CPU-Z module and channel readings, DDR4 command and organization research | Memory read |
| Storage | Toshiba MQ04ABF100 specifications, HDD and SATA read research | Windows startup |
| Cooling | Service documentation and thermal research for the four cooling parts | Thermal fault |

Beginner explains the job of each component. Engineering adds mechanisms, specifications and evidence limits. For example, the RAM guide explains the theoretical bandwidth derived from the observed channel configuration. The storage guide distinguishes the published rotational delay from total request time. The guides preserve the mode in the URL when following component or lab links.

The production build, 42 unit tests, both architecture validators and 30 browser checks passed. The browser checks covered both modes, citations, keyboard navigation, direct hash reloads and lab links at desktop and mobile widths.

Phase 6 remains open for the remaining assemblies, approved visual bindings and assistive technology review. [Phase 6 checklist](../development/PHASE_6_CHECKLIST.md)
