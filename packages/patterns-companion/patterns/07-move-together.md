# 7. Linked elements move through stages together · Cadence companion

Base: [pattern 7](../../patterns/patterns/07-move-together.md) · resource `cadence-patterns/patterns/07-move-together.md` (pinned 0.6.0).

<details>
<summary>For agents · stages in Cadence</summary>

- The implementation core defines no stages. Stages, readiness gates and the batch that moves together belong to the process plant that runs the Flow. Process plants realise this pattern in their own docs; they may narrow it, never widen it.
- Adding a Skill adds a link in its owner's description without moving the owner through the stages again.

</details>
