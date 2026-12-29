# Question card · Cadence companion

Base: [question card template](../../patterns/templates/question-card.md) · resource `cadence-patterns/templates/question-card.md` (pinned 0.6.0).

**Ask your owner before you ask the human.**

<details>
<summary>For agents · the question card in Cadence</summary>

- Cadence contract: "Agent Communication · question escalation card" of the implementation core, packaged as `question-card.md` in the `ticket-check` format; senior assistants publish their own preset as a Communication Ticket child of their Assistant issue.
- Levels map to attention marks on the board that tracks the item, set by the top entry point through the Publisher: red = the work cannot move without a person's decision; yellow = work continues on the recommended option or stub and a person's answer is very useful (only when that option or stub is reversible, otherwise red; the later answer travels down as a replacing answer applied through `how_to_undo`, without a second resume); green = settled by an owning assistant below the person (no mark).
- Transport reuses the existing ledgers (Gardener assignment relay, chat callback mailbox); no new queue.
- Template fields map one-to-one to that card: Question ID = `request_id`, Asker's open request = `upstream_request_id`, Correlation = `correlation_id`, Area = `area`, Dedup key = `dedup_key`, Hop ID = `hop_id`, Outcome = `outcome` (passed up = `forwarded-up`, escalated to a person = `escalated-to-human`, returned unexecuted = `returned-unexecuted`), hop notes = `answer_notes[]`, Linked askers = `linked_askers[]`, Replaces earlier answer = `answer_history[]` with `revision` and `supersedes`, missing fields = `missing_fields`. The dedup normalization rule and replay protection (same `request_id` and `hop_id` returns the recorded state) stay in that card. "The same question" is judged by meaning by the receiving owner and dedup applies within one receiving owner; after a card closes, the same key reuses the recorded answer while its basis is unchanged.
- No deployment or consumer adoption is established by this file.

</details>
