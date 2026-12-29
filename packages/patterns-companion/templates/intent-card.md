# Intent card · Cadence companion

Base: [Intent card template](../../patterns/templates/intent-card.md) · resource `cadence-patterns/templates/intent-card.md` (pinned 0.6.0).

**The entry point restates intent; it never adds authority.**

<details>
<summary>For agents · the Intent card in Cadence</summary>

- Cadence fills the Intent card at the Gardener entry point through the Interpreter (`request-interpret`); the Gardener consumes it for its strict-execution checklist, task record and delegation cards.
- Template fields map one-to-one to the implementation core's `cards/intent-card.md`: Objective = `objective` (the request's `intent`), Expected outcome = `expected_outcome`, Constraints = `constraints_verbatim`, Authority envelope = `authority_envelope`, Scope and non-goals = `scope` / `non_goals`, Priority and urgency = `priority` (Urgency 1–10 with source and reason), Feedback = `feedback`, Verification = `verification_required`, Ambiguities = `ambiguities`, Escalate when = `escalate_when`, Related cards = `related_cards`, Next consumer = `next_consumer`, Original reference = `original_reference`, Fidelity report = `fidelity_report` (optional for `ticket-check`; the Interpreter always fills it and `interpret-check` checks it). Decision level values are those of the Senior assistant mindset; the per-request override sits inside `authority_envelope`.
- Bypass: greetings, pure questions and paused voice speech get no card.
- No deployment or consumer adoption is established by this file.

See the [pattern 18 companion](../patterns/18-intent-first.md).

</details>
