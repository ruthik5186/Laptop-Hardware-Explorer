# Learning modules, simulation scenarios and 3D bindings

[Design records](learning.json) · [JSON Schema](learning.schema.json) · [Catalog v2](catalog.json) · [Evidence register](../research/EVIDENCE_TABLE.md)

This Phase 2 contract describes instructional examples for Lenovo E41-55 82FJ00A0IH. The examples carry the classification **Engineering inference**. A source ID links to a row or grouped row in the evidence register, which points to the [source register](../research/SOURCE_REGISTER.md). D10 and D16 include successive observations. Use U09 for active mode and cache details. No scenario measures this laptop, diagnoses a failure or changes its settings.

## Learning contract

A lesson names one scenario and provides an objective, a self-check question and an answer for each mode. A scenario declares its start and locally unique step IDs. Each step supplies ordered component focus, evidence, two transcript versions and zero or more choices. The first focus is the primary selection. A choice has a stable action ID, destination and two labels. An empty choice list ends the run and reveals the question. Reveal the answer on request. Offer replay without scoring.

The two modes share transitions, evidence, component IDs and outcomes. Beginner explains cause and effect in ordinary language. Engineering adds mechanisms, assumptions and limits. Changing mode replaces all labels and text at the current step, including a revealed answer. Preserve previous choices, focus and pause state. Keep the full history in the transcript so paths that converge still explain the selected fault.

| Lesson | Beginner takeaway | Engineering check |
|---|---|---|
| Memory read | The processor can find a nearby copy or fetch from RAM | Explain why a row hit still needs a column read, while a cache hit skips DRAM |
| Startup | Different programs take turns starting Windows | Distinguish firmware selection, Windows Boot Manager, loader and kernel responsibilities |
| Thermal fault | A spinning fan helps only when heat reaches the fins and air moves through them | Compare contact and convection resistance at equal load and ambient conditions |

## Deterministic walkthroughs

Use the scenario IDs below with the existing hash route, for example `#/lab/memory-read?mode=beginner`. Step IDs in each path also give the order of the screen-reader transcript. Every path is available in either mode without drawing a scene.

| Scenario | Decisions | Expected steps | Outcome |
|---|---|---|---|
| memory-read | hit | load → local | Cache supplies the request |
| memory-read | miss, open | load → select → read → return | Matching open row permits a column read |
| memory-read | miss, closed | load → select → activate → read → return | Idle bank needs activation first |
| startup | available | post → choose → manager → loader → kernel | Illustrative UEFI Windows path reaches kernel initialization |
| startup | missing | post → choose → halt | No usable startup option. Disk condition remains undetermined |
| thermal-fault | normal, clear | heat → conduct → reject → compare | Reference cooling path |
| thermal-fault | normal, blocked | heat → conduct → restrict → compare | Reduced heat rejection at the fins |
| thermal-fault | contact | heat → poor → compare | Increased resistance before the heatsink |

### Playback and recovery

| Input | Required behavior |
|---|---|
| Open or reset | Start paused at the declared first step. Clear history, fault, answer visibility and stale highlights. Preserve mode |
| Step or play | Follow a sole transition. At multiple choices stop and wait for an explicit action. Never select a fault automatically |
| Pause | Cancel automatic advancement. Keep the same visible step and focus |
| Choose | Accept only a listed action for the current step. Append the decision and destination. Keep the selected branch in history |
| Back | Pop one transition, restore focus and pause. At the start do nothing. A new choice replaces the discarded branch |
| End | Stop playback, preserve transcript and offer the self-check and reset |
| Invalid content | Reject broken references before release. At runtime stop with a readable error, keep the last valid text and offer restart |

Transitions represent milestones. Animation duration cannot be interpreted as circuit time, latency or heat rate. For instance, select a miss and a closed bank in Beginner, switch at activation to Engineering and inspect tRCD. Continue to the same read and return steps. Reset and choose a cache hit to compare the shorter path.

## Binding and accessibility rules

Bindings join a catalog component to a pair of accessible labels, an evidence row and an optional **reserved** Blender node name. All placement is unverified. Isolated studies use a neutral scene with an “Illustrative component” label. No node is authorized for physical placement on the laptop. A supported identity alone cannot authorize placement.

| Binding kind | Components | Behavior |
|---|---|---|
| Isolated study | cpu, memory, hdd, heatsink, heatpipe, fan | Reserve `study_<component>` for a later standalone GLB. The memory study represents the subsystem and assigns no physical socket |
| Diagram | memory-controller, system, uefi, thermal-interface | Null node. Show functional annotations or the list. Firmware does not select an assumed flash package |

The remaining catalog components have no binding in this lesson set. Use catalog text only. Never guess a mesh by name similarity. Phase 5 must supply a reviewed asset manifest with file, revision, node inventory and provenance before loading a study. Require a unique node match. Any installed-scene placement needs separate location evidence, a contract revision and review. Generic models cannot supply that evidence.

1. Resolve focus to labels and expose the transcript, sources and keyboard choices first. Keep the active step announced and indicate focus with a label and outline as well as color.
2. With an approved study available and explicitly requested, highlight the matching isolated node. Use the same selection for the SVG schematic. A mesh pick opens its component information without advancing the lesson.
3. Missing assets, blocked WebGL, ambiguous nodes or context loss leave the transcript and controls usable. Preserve the current step and mode. No GLB is required for any walkthrough.
4. Reduced motion disables camera tweening and autoplay by default. Keyboard and touch controls must support the same actions. A text list supplies the entire experience if SVG also fails.

## Implemented diagram bindings

Checkpoint 056 uses the approved focus IDs for three functional schematics. Each step’s first focus ID selects the primary component. The remaining IDs mark other active components. Mode changes update the wording and retain the selected IDs. The visuals depict functional relationships. Evidence for physical placement is still governed by the binding rules above. The component list and live announcement convey focus outside the decorative nodes. The labs run without viewer assets. [Checkpoint 056](../checkpoints/CHECKPOINT_056.md)

## Validation boundary

Run `python3 architecture/check_catalog.py` and `python3 architecture/check_learning.py` with Python 3.10+ and jsonschema 4. The second checker traverses the eight expected routes, validates both modes, resolves evidence and component IDs, and rejects broken references, loops, unsupported placement and missing copy. These are offline design tests. The checkpoint records browser checks for the functional diagrams. Desktop screen-reader and isolated GLB binding checks remain open.
