# 6. Exemplars and top-down descriptions · Cadence companion

Base: [pattern 6](../../patterns/patterns/06-exemplars-and-top-down.md) · resource `cadence-patterns/patterns/06-exemplars-and-top-down.md` (pinned 0.6.0).

<details>
<summary>For agents · exemplars and reading order in Cadence</summary>

- **Exemplars are plant data.** The plant that owns an element type binds its exemplar; this companion names none. An element carries its own exemplar link.
- **Exemplars give layout, not rules.** Check the exemplar for the current layout. Rules come only from pinned layers. A rule seen only in an exemplar is a proposal for its owning layer, not an instruction, and is reported as a provenance gap ([pattern 15](../../patterns/patterns/15-rule-provenance.md)).
- Description order and comment layout: the base issue standard of the implementation core (human part, then a collapsed agent block).
- For generated files the template of the implementation core is the exemplar.

</details>
