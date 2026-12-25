# Inside My Laptop wireframes

Phase 3 · Checkpoint 026 · Lenovo E41-55 82FJ00A0IH

The desktop drafts use a 1366 px viewport. The mobile drafts use 360 px and place the active task in one column. Brackets indicate a control or link. Repeated page headers are omitted from the mobile examples. The approved contracts define routes, evidence and scenario behavior. [Technical architecture](../architecture/TECHNICAL_ARCHITECTURE.md) · [Learning and simulation](../architecture/LEARNING_AND_SIMULATION.md)

## Explore and inspect

```text
DESKTOP · #/explore/memory?mode=beginner

[Skip to content]
Inside My Laptop     [Explore] [Lessons] [Sources]     [Beginner] [Engineering]
Lenovo E41-55 · 82FJ00A0IH

 Components                  Hardware overview              Working memory
 [Search components]         [Diagram] [List]                16 GB · DDR4-2400
 [Processor]                 Functional diagram             Dual-channel is active.
 [Working memory selected]   [Processor] → [Working memory]  [Observed · CPU-Z U09]
 [Hard drive]                [Hard drive]   [Cooling]        [See sales configuration]
 [Cooling]                                                  [Open memory-read lesson]
```

```text
MOBILE · #/explore/memory?mode=engineering

[Explore] [Lessons] [Sources]
[Beginner] [Engineering]
Lenovo E41-55

[Choose component · Memory]
[Diagram] [List]
[Processor] → [Memory selected]

System memory
2 × 64-bit · 1197.6 MHz DRAM clock
17-17-17-39 · tRC 56 · 1T
[Observed · CPU-Z U09]
[View sales and platform figures]
[Open memory-read lesson]
```

The mobile component chooser expands the same searchable list in place. Selecting a result closes it and focuses the component heading. The diagram uses logical relationships and exposes each selectable component in the companion list. Show DDR4 operating data with U09. The comparison section lists the 8 GB sales configuration and 32 GB platform test result with distinct labels and sources. [Hardware findings](../research/CPU_Z_RESULTS.md) · [Component database](../architecture/COMPONENT_DATABASE.md)

## Lesson library and simulator

```text
LESSON LIBRARY · #/lab

Lessons
[Memory read]    Follow a CPU request from cache to memory.
[Windows startup]    Follow control from POST to the Windows kernel.
[Thermal fault]   Compare contact resistance and restricted airflow.
```

```text
DESKTOP · #/lab/memory-read?mode=engineering

Inside My Laptop     [Explore] [Lessons] [Sources]     [Beginner] [Engineering]
[All lessons]  Memory read

 Select a row                               Transcript
 The request missed all caches.             1. CPU issues a load
 [Memory controller] → [DDR4 memory]         2. Request reaches DRAM
 [Diagram] [List]                            [Evidence · D10, M08, M07]

 Choose the bank state
 [Row hit] [Precharged bank]

 [Back] [Reset]
 Waiting for a choice
```

```text
MOBILE · #/lab/thermal-fault?mode=beginner

[All lessons]
Thermal fault
Compare the cooling paths
Heat may have trouble reaching the cooler
or leaving its fins.

[Read transcript] [Show diagram]
[Back] [Reset]

What can you learn from hearing the fan spin?
[Reveal answer]
```

At a branch, pause and present one button per choice. Only offer play or single-step progression where a sole transition exists. Play pauses at the next branch. On the terminal step reveal the question, then display the answer on request. Back restores the last decision point one step at a time, and Reset returns to the paused start. The mode selector changes wording while preserving progress, prior choices and answer visibility. [Scenario definitions](../architecture/learning.json)

## Sources

```text
DESKTOP · #/sources/U09                  MOBILE · #/sources/U09

 Sources                 CPU-Z U09       [Back to component]
 [Find source]           Observed        CPU-Z U09 · Observed
 [CPU-Z U09 selected]    Memory tab     Memory tab
 [LaptopCheck U08]       2 × 64-bit     2 × 64-bit active
 [Lenovo model sheet]    [Read summary] [Read summary]
 [Back to component]                    [Related claims]
```

A visit from the inspector or lesson offers a return to that context with selection and mode intact. A direct link shows an appropriate route back to Explore. The redacted summary is the source for owner screenshots. Manufacturer citations link out from their source records. [Source register](../research/SOURCE_REGISTER.md)

## Empty, loading and fallback states

```text
[Working memory]                          [Thermal fault · current step]
Loading isolated study…                   Study unavailable. Continue with the diagram.
[Use diagram] [Use list]                  [Diagram] [List] [Retry study]

Component unavailable                     Lesson could not continue
[Browse components]                       [Read transcript] [Restart lesson]

No components match “xyz”
[Clear search]
```

The initial experience is Diagram with List available from the same view selector. Load a reviewed isolated study only on request, when a binding and asset are available. Label it “Illustrative component.” If WebGL fails, retain selection, route and scenario step. Report the failure next to the view selector and keep focus on that control or its fallback. The same text and scenario controls work in List view. [Binding and accessibility rules](../architecture/LEARNING_AND_SIMULATION.md#binding-and-accessibility-rules)

## Interaction notes

- Use visible navigation and a labeled mode selector. Expose the current page and selected mode to assistive technology. Default to Beginner when the route omits mode.
- Use button and link semantics, a skip link, visible focus and logical tab order. On route changes focus the main heading. For mode switches retain focus on the mode control. On step changes announce the heading once. During autoplay keep focus on playback controls.
- At 360 px stack content and wrap controls. Put the current step and choices before the optional scene in reading order. Keep text readable at 200% zoom and aim for 44 px touch targets. In wide layouts pair the step and transcript without changing that reading order.
- Use graphite surfaces, cyan focus and amber warnings with plain text labels. Use a readable UI sans serif and monospace for timing values. Meet WCAG AA contrast in implementation. Reduced-motion mode defaults to manual stepping and disables camera tweening.
