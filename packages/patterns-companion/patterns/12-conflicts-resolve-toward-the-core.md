# 12. Conflicts resolve toward the core · Cadence companion

Base: [pattern 12](../../patterns/patterns/12-conflicts-resolve-toward-the-core.md) · resource `cadence-patterns/patterns/12-conflicts-resolve-toward-the-core.md` (pinned 0.6.0). See also [Core behavior](../../patterns/concepts/core-behavior.md).

<details>
<summary>For agents · where the core lives in Cadence</summary>

- **The core** is `cadence-patterns` (pinned) plus the implementation core: `instructions/assistant-core.md` and `agents/base-assistant/`. The layer map is in the [Layer companion](../concepts/layer.md).
- **Core smoke** is the [lifecycle smoke checklist](../../patterns/docs/assistant-lifecycle.md#smoke-checklist) (patterns 01–19) plus each pattern's `## Check`. Higher plants add their own sets and inherit these.
- Standing rules for issues and comments come from the issue standards of the implementation core: base, Flow and Assistant.
- When a higher instruction contradicts the core, follow the core and name both rules and layers ([pattern 15](../../patterns/patterns/15-rule-provenance.md)).

</details>
