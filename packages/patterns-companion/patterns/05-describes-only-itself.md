# 5. Every element describes only itself · Cadence companion

Base: [pattern 5](../../patterns/patterns/05-describes-only-itself.md) · resource `cadence-patterns/patterns/05-describes-only-itself.md` (pinned 0.6.0).

<details>
<summary>For agents · description boundaries in Cadence</summary>

- Generated files are the source: the implementation core's `agent-create`, `skill-create` and `flow-create` with `templates/agent.md`, `templates/SKILL.md` and `templates/flow.md`. A tracker issue links its file instead of copying its body.
- Standards: the implementation core keeps a base issue standard, one for Flows and one for Assistants.
- An Assistant lists the Skills and sub-assistants it owns as links, plus its own role and authority; never a Skill's procedure or a Flow's schedule.

</details>
