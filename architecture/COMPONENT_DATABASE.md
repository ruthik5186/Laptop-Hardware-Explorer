# Component database design · version 2

[Catalog](catalog.json) · [Assembly coverage and units](ASSEMBLY_COVERAGE.md) · [JSON Schema](catalog.schema.json) · [Validation cases](catalog.cases.json)

The static catalog targets one MTM, Lenovo 82FJ00A0IH. Its 55 records cover the [Phase 1 inventory](../research/HARDWARE_INVENTORY.md), including functional groups and alternatives. Counting records does not give a physical parts count. The 14 logical edges are examples for subsequent scenario design. They do not describe board traces or an exhaustive graph.

## Record contract

- One catalog has an exact version and MTM. Components have stable unique IDs, editorial labels and one or more claims. Use IDs for lessons and bindings. Matching Samsung part numbers still represent distinct slot records.
- Claim identity within a component is the tuple of key, scope, source and locator. Keep evidence next to each value. The schema enforces the [dictionary](ASSEMBLY_COVERAGE.md#property-dictionary) through its property definition. New keys require a type, unit, examples and review. Missing keys mean no claim has been entered. An explicit unknown has null value and unit with an explanatory locator. A false boolean is an actual negative claim.
- Each directed relationship has an origin, target, kind, conceptual scope and citation. Containment must be acyclic. Data, power and thermal paths can have distinct return paths. Keep mesh placement, scene coordinates, fault state and text outside the catalog.
- Conflict entries reference a component, property keys, competing sources, review status and decision. A scoped decision preserves both values in their respective contexts. Open issues stay visible. Never silently pick the largest or latest value. Keep prior versions in Git and review changes alongside their sources.

## Evidence policy

| Scope | Brief classification | Interpretation |
|---|---|---|
| observed | Photograph verified | Only visible readings from U02–U06 or U09. U06 shows a historical interior. Screenshots establish what software displayed |
| reported | Unknown / needs investigation | Owner-provided Windows text U07–U08. Preserve the reported value and identify the method. Independent verification remains open |
| sales | Exact SKU documented | S59 describes the sold configuration, including negative claims |
| platform | Platform-level specification | S01 or S02 support an option or service assembly |
| model | Manufacturer verified | S03 or S15 describe processor or disk capabilities and ratings |
| conceptual | Engineering inference | Logical links and teaching examples. No installation, measurements or wiring implied |
| unknown | Unknown / needs investigation | Explicit evidence gap. The cited source supplies context only |

Resolve S IDs via the [source register](../research/SOURCE_REGISTER.md), including its external links. U IDs lead to [redacted observations](../research/EVIDENCE_TABLE.md), [Windows reports](../research/DEVICE_RESULTS.md) or [CPU-Z](../research/CPU_Z_RESULTS.md). Locators such as F05, D08 and J01 identify research rows or source fields. Do not publish raw identifiers. Validate new sources against the scope allowlist before extending it.

## Presentation and conflicts

Show observed and reported information with distinct labels. Keep sales, model and platform facts in comparison panels. A catalog entry alone cannot trigger a mesh. For example, the NVMe entry describes an option. The M.2 population field is unknown. Fingerprint, card reader and optical drive are excluded from the sales configuration.

Memory shows 16 GB observed, 8 GB at sale and 32 GB tested on the platform. Do not add the memory parent to its two children. U08 reports identical fields for both modules. Repeating those fields for each slot does not assign channel A or B to a physical socket. The Windows Speed and SPD Max Speed readings are preserved separately. Use configured-rate and the observed DRAM clock to explain operation. Keep raw labels out of automated unit conversion.

## Validation and migration

Run `python3 architecture/check_catalog.py` from the repository root with Python 3.10+ and jsonschema 4. The offline design check validates the schema, records, coverage IDs, source IDs, claim identities, graph references, containment and conflict references. It runs positive and negative patches in memory. Source interpretation and placement evidence require editorial review.

Checkpoint 023's [example](catalog.example.json) uses the [archived v1 schema](catalog.v1.schema.json). Version 2 keeps its eight component IDs, revises the power path through DC-in, adds conflict records and separates text reports from image evidence. Reject unknown versions. Do not load both catalogs as one inventory. Migrate by reviewing each prior claim against the dictionary, retaining its provenance and adding explicit conflict decisions.

In Phase 4 infer readonly TypeScript records from strict Zod schemas and test parity using these fixtures. Build lookup indexes only after validation. Serve the validated static data without a backend.
