# 18. Intent first · Cadence companion

Base: [pattern 18](../../patterns/patterns/18-intent-first.md) · resource `cadence-patterns/patterns/18-intent-first.md` (pinned 0.6.0).

<details>
<summary>For agents · intent in Cadence</summary>

- **Entry point intake:** the entry point owns the user's intent. It restates the intent before planning and records it on the request card it creates, so every downstream hop inherits it. Delegates receive the relevant intent, constraints, authority and acceptance criteria; the entry point reviews their results against the full intent.
- **Intent field: request standard v2.** Every request carries `intent`. A request that starts from a person's words carries the Intent card `cards/intent-card.md`, whose `objective` is that `intent` (field map in the [Intent card companion](../templates/intent-card.md)); `ticket-check` validates it. Version 1 cards stay valid.
- An executor that replaces the how records `changed: <what> · reason: intent` in the agent block ([pattern 15](../../patterns/patterns/15-rule-provenance.md)).
- Role layers may change tone, not the answer order.
- Within an intent-first answer, ask only when the intent is unclear; any other question to a human follows [pattern 19](../../patterns/patterns/19-ask-only-what-the-human-holds.md).

</details>
