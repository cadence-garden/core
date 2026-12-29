# Layer · Cadence companion

Base: [concept Layer](../../patterns/concepts/layer.md) · resource `cadence-patterns/concepts/layer.md` (pinned 0.6.0). See also [pattern 12](../../patterns/patterns/12-conflicts-resolve-toward-the-core.md).

<details>
<summary>For agents · the one Cadence layer map</summary>

This is the only Cadence layer map; other companions link here.

| Layer | Cadence source |
|---|---|
| 1 Protocol patterns | `@cadence-garden/patterns` (exact pin) plus this companion, mounted by the implementation core under `cadence-patterns/` and `cadence-patterns-companion/` |
| 2 Implementation core | `instructions/assistant-core.md` and `agents/base-assistant/`, with its templates and creation Skills |
| 2b, 2c … | Plants built on the implementation core, in their dependency order (tool plants, then process plants). Each may name only itself and lower layers. |
| 3 Entry point | the Gardener and its extensions |
| 4 Project | the consumer's `.cadence/` configuration and project standards |
| 5 Card | the element's description card and the filled card of the run |
| 6 Prompt | the chat instruction |

- **Core wins** in code: `createPackage` rejects conflicting resource or capability ownership.
- **Smoke:** core smoke is the [lifecycle smoke checklist](../../patterns/docs/assistant-lifecycle.md#smoke-checklist) plus each pattern's `## Check`. Higher layers add their own sets and inherit the sets below.

</details>
