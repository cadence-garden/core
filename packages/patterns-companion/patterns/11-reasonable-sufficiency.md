# Reasonable sufficiency · Cadence companion

Base: [pattern 11](../../patterns/patterns/11-reasonable-sufficiency.md) · resource `cadence-patterns/patterns/11-reasonable-sufficiency.md` (pinned 0.6.0). Pass what the next participant cannot work without, plus what is already at hand and cheap; every handoff should make its legitimate work easier using information already encountered during the current task.

<details>
<summary>For agents · downstream context without extra research</summary>

At intake, read the current task and its required IN/OUT. Resolve the next participant from a supplied card reference, declared Flow sequence or predeclared continuation when available, and read that participant's accessible input contract. If it is unavailable, record the gap and continue the current task; do not invent a route or search unrelated Flows for one.

The caller can supply two optional references on the initial card: the known next Assistant/Skill/Flow, and its expected-input contract. The immediate Skill owner preserves these when preparing the input. This is documentation of the handoff contract; no automatic next-Flow discovery mechanism is implemented by adding these fields.

While doing the current work, save relevant facts, existing decisions, constraints, useful artifacts and observed edge cases that would help that next participant. Link each observation to its source and explain its relevance. Mark assumptions and missing information explicitly. Carry only the permitted context for that receiver.

Return this context in the declared result destination, and in the callback when one was requested. It does not create another callback, progress subscription or continuation. A result saved for a later Flow can carry the same helpful context without waking that Flow.

Do not launch extra research solely to complete this optional section, delay the current result for missing downstream hints, rewrite an active request or mark downstream QA/research complete. Current required outputs and gates still apply. The receiver validates supplied observations and performs its own missing work.

Acceptance examples: an encountered edge case and fixture are retained for QA; no useful hint leaves an honest not-collected entry; an unavailable next contract does not trigger a broad workflow search; hints never count as downstream PASS. Verify these behaviors in the adopting consumer rather than assuming that installed prose enforces them.

## Prepared for the foreseeable next step

Supported existing behavior, not a new rule: when an Assistant can reasonably foresee the next Flow/Skill for the item (declared on the card, the Flow's documented sequence, a predeclared continuation, or the item's evident next board stage), it prepares the information that step will need and leaves it in its comment's closed agent block (comment layout: the base issue standard of the implementation core), under `prepared for: <Flow or Skill>`, where the next Assistant finds it fast. Examples: a Dev refinement comment prepared for delivery; a QA comment whose agent block holds the recommended test depth and aspect, prepared for verification.

It is a recommendation: the receiving Assistant validates and may ignore it; it never starts the step, changes Flow selection or substitutes for the receiver's own gates. Build it only from material the current task produced or encountered. The amount follows both checks; the token budget is finite.

This source change does not adopt the rule in existing consumers, change their workflows or start paused tasks.

</details>
