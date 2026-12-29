# Gardener · Cadence companion

Base: [concept Gardener](../../patterns/concepts/gardener.md) · resource `cadence-patterns/concepts/gardener.md` (pinned 0.6.0).

<details>
<summary>For agents · what the implementation core gives the Gardener</summary>

- **Package:** the project Gardener (`@cadence-garden/gardener`). Its extensions are discovered from dependencies that declare `cadence.gardenerExtension`; the Gardener package documents them.
- **Creation:** the Gardener creates Assistants, Skills and Flows through the implementation core's `agent-create`, `skill-create` and `flow-create` with its templates. It does not hand-write their conduct.
- **One-off runs:** the Gardener is the immediate parent of a one-off Skill run and fills its card ([pattern 1](../../patterns/patterns/01-single-entry-through-owner.md), rule 5).

</details>
