# Technical architecture · Phase 2 draft

The target is one static educational application for Lenovo E41-55 82FJ00A0IH. [Phase 1](../research/PHASE_1_REPORT.md) establishes a functional model. Evidence controls what can appear in every representation. No backend, live hardware probing or account is required.

## Runtime and ownership

```mermaid
flowchart TD
    Sources[Reviewed claims and citations] --> Validate[Schema and graph checks]
    Validate --> Catalog[Read-only catalog]
    URL[Router selection and mode] --> Shell[React shell]
    Catalog --> Shell
    Shell --> Panel[Inspector and references]
    Shell --> Map[Accessible SVG and list]
    Shell --> Viewer[Optional GLB viewer]
    Catalog --> Lessons[Lesson and scenario selectors]
    Lessons --> Steps[Pure step transitions]
    Steps --> Store[Zustand session]
    Store --> Map
    Store --> Viewer
    Store --> Panel
```

React Router owns shareable hash paths such as `#/explore/memory?mode=engineering`, `#/lab/startup` and `#/sources/U09`. Set Vite base to `/Laptop-Hardware-Explorer/` on project Pages and resolve assets through that base. Hash navigation permits direct reloads on static hosting. Default to beginner mode and the component list for unknown IDs, with a visible explanation. A selection from any view navigates once. Back restores the route. Changing mode keeps the selection. A new scenario resets the step and fault.

Zustand owns only transient state such as explosion fraction, active scenario step, play state, fault and view preference. Keep camera interpolation in the renderer. Never copy claims into the store. Pure selectors join catalog IDs to labels, sources and eligible paths. Keep the shell and textual evidence available when any optional asset fails.

## Modules and contracts

| Module | Input and responsibility | Boundary or fallback |
|---|---|---|
| Reference database | Validate the [catalog](COMPONENT_DATABASE.md), index claims and sources, resolve IDs | Reject invalid releases before publishing. Show an unavailable message for a corrupt download |
| Component panel | Selected ID and mode yield explanation, properties, citations and uncertainties | Present installed, sales and option claims separately. Keep units and source links in both modes |
| Learning modules | Ordered lesson IDs, component IDs and objectives | Beginner steps and analogies share facts with engineering explanations. Provide a text transcript |
| 3D laptop viewer | Load a GLB only on demand. Bind named nodes to component IDs and emit selections | Blender exports low-poly assets in metres with stable node names. Hide unsupported placement and retain SVG/list access |
| Exploded-view controller | Apply normalized 0–1 offsets from original local transforms | Reset from originals on collapse. Use instant endpoints under reduced motion |
| Motherboard inspector | Filter to supported assemblies and offer keyboard selection | Schematic regions only for unmapped parts. No asserted IC location or trace |
| Electrical diagrams | SVG consumes directed power relationships and step highlights | Missing rail values remain unknown. Distinguish illustrative flow with text and line style |
| Data-flow diagrams | SVG consumes directed request and response steps | Explicitly separate logical paths from wiring. Show alternate storage only in comparison mode |
| Power-on simulator | Advance a sequence of functional milestones with pause, step and reset | POST, UEFI, loader and OS milestones follow the Windows lesson. No inferred timings or measured rail order |
| Thermal simulator | Apply illustrative load and cooling changes per step | Use relative heat levels until calibrated. No invented temperatures, fan curves or shutdown thresholds |
| Hardware diagnostics | Map a symptom to possible causes, evidence and safe observations | A simulated fault changes the lesson only. Never diagnose the owner's machine automatically |

### Worked interaction

Open memory in engineering mode. The panel joins the two slot records and U09 channel evidence. Selecting the CPU read step highlights CPU and memory in SVG. The same IDs may highlight approved 3D nodes. A step advances only through a declared transition. A missing target stops playback and presents the transcript. Reset clears highlights and restores the original view. Sales memory stays in its comparison section throughout.

The [learning and simulation contract](LEARNING_AND_SIMULATION.md) specifies the two modes, branch history, reset behavior and binding eligibility. [Learning records](learning.json) reference catalog v2 by component ID.

## Proposed source tree and dependencies

| Future path | Tools and purpose |
|---|---|
| `src/app/` | React 19 shell and React Router navigation. Vite splits route and viewer bundles. Strict TypeScript checks module contracts |
| `src/domain/`, `content/` | Zod validates untrusted JSON and supplies inferred TypeScript records. Content holds versioned claims, sources, lessons and scenarios |
| `src/session/` | Zustand selectors subscribe only to changing session fields |
| `src/ui/`, `src/features/{inspector,learn,references}/` | Tailwind CSS for responsive graphite surfaces and cyan/amber highlights. Motion for React handles optional UI transitions |
| `src/features/viewer/`, `assets/blender/`, `public/models/` | Blender source stays outside deployment. Three.js renders GLB through React Three Fiber with Drei controls and loaders |
| `src/features/{diagrams,startup,thermal,diagnostics}/` | Native SVG supports accessible paths. Pure transitions run independently of React and WebGL |
| `tests/{unit,e2e}/`, `.github/workflows/` | Vitest covers domain invariants. Playwright exercises routes, keyboard and fallback. GitHub Pages serves the validated Vite output |

Choose mutually compatible React 19, Fiber, Drei and Three.js versions in Phase 4 and commit a lockfile. Use one Three.js instance and ensure optional viewer imports never enter the initial bundle.

## Proposed acceptance budgets

- Initial JS ≤250 KiB gzip on a cold 2D route. No model requests before viewer activation. First overview GLB ≤3 MiB transferred, ≤100k visible triangles and textures ≤2048 px per side. Load details separately and dispose resources on exit.
- Render on demand. Stop idle animation and pause on hidden tabs. Target ≥30 fps median over a repeatable 10-second orbit at 1366 × 768 on the target laptop. Cap pixel ratio at 1.5 and offer the 2D view on slow devices or context loss. Record browser, power mode and hardware with results.
- At 360 px and desktop widths verify keyboard-only selection, focus restoration, readable labels, reduced motion and equivalent step controls without WebGL. Responsive images need dimensions and text alternatives. No meaning relies solely on color.

These are proposed targets. Measurement starts with project setup. See the [roadmap](PHASE_2_CHECKLIST.md).
