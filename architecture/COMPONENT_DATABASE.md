# Component database design · version 1

Use a static, versioned catalog per machine. The [JSON Schema](catalog.schema.json) defines the design contract. The [example](catalog.example.json) is a test fixture with eight components and four conceptual relationships, covering a subset of [inventory](../research/HARDWARE_INVENTORY.md). It is deliberately incomplete. No server or writable database is needed.

## Record model

| Record | Key and cardinality | Rules |
|---|---|---|
| Catalog | One MTM and schema version | Reject unknown versions. Preserve the previous validated release until a migration passes |
| Component | Stable unique ID, label and one or more claims | IDs survive label changes. CPU-Z slot IDs describe reported instances. Identical part numbers can belong to separate instances |
| Claim | Component ID + key + scope + source + locator | Preserve value, unit, classification and provenance together. A count or text uses null units. Unknowns use null values. Absence means no entry yet |
| Relationship | Origin + target + kind + source + locator | Explicit direction. Contains models membership, data models a logical transfer, power models energy flow and thermal models heat transfer. Each edge is an engineering inference |
| Reference | Source ID and locator | Resolve S IDs through the [source register](../research/SOURCE_REGISTER.md) to original URLs. Resolve U IDs through the [evidence table](../research/EVIDENCE_TABLE.md) or the source register to redacted observations. Never publish private originals |

In Phase 4 infer readonly TypeScript types from strict Zod schemas corresponding to Catalog, Component, Claim and Relationship. Narrow claim values by scope and property key before arithmetic. Derive component and relationship indexes after validation. Test Zod against the same valid and rejected fixtures as JSON Schema. Do not maintain another hand-written copy of the TypeScript shapes.

## Reading and editing

1. Filter by MTM and component ID. For installed facts display only observed claims. Label screenshot readings with their software source. “Photograph verified” here means visible in the supplied image. It does not certify hidden electronics.
2. Show sales, platform, model and conceptual claims in separate groups. Keep unknowns visible with a reason. Example: board revision is null because CPU-Z repeats the product name. Never substitute the chipset revision.
3. For memory show 16 GB observed, 8 GB sales and 32 GB tested maximum. Count the two slot capacities once when validating the aggregate. Do not add the parent again. Keep clocks in MHz and transfers in MT/s.
4. If two observations disagree, retain both with locators and flag for editorial review. Never silently choose the larger value. Store revised readings as a reviewed catalog revision in Git. Incompatible shape or unit changes require a version bump and migration tests.
5. Validate unique IDs, reference resolution, non-self edges, acyclic containment and property units after schema validation. Bidirectional data transfers can have separate directed edges. No relationship authorizes placing a mesh or drawing a PCB trace.
6. Keep lesson text, scenario steps and geometry bindings outside hardware records. Join them by stable ID. A binding needs its own placement evidence. Missing bindings retain the text and diagram view.

### Before extending the fixture

Define a property dictionary for allowed units and primitive types, and a separate evidence method for owner text such as U08. A Windows text report must never be recast as a screenshot. Add reviewed mappings for battery, cooling, radio, display, keyboard, touchpad, audio, RTC, firmware and platform-only alternatives. The current fixture does not assert any of those as identified parts.
