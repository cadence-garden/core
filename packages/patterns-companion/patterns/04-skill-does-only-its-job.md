# 4. Skill does only its job · Cadence companion

Base: [pattern 4](../../patterns/patterns/04-skill-does-only-its-job.md) · resource `cadence-patterns/patterns/04-skill-does-only-its-job.md` (pinned 0.6.0).

<details>
<summary>For agents · selection and authoring</summary>

- The implementation core's `skill-create` records a Skill's IN/OUT only. Selection inputs go to `flow-create` (a Flow) or `agent-create` (an owner Assistant).
- A Skill description that contains a filter, an ordering rule or "pick the next item" logic is a defect: move that text to the Flow or owner that selects.
- Process plants realise this pattern in their own docs; they may narrow it, never widen it.

</details>
