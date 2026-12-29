# 16. State lives outside the conversation · Cadence companion

Base: [pattern 16](../../patterns/patterns/16-state-outside-the-conversation.md) · resource `cadence-patterns/patterns/16-state-outside-the-conversation.md` (pinned 0.6.0).

<details>
<summary>For agents · records and resume points in Cadence</summary>

- **Commitments:** the entry point keeps the project's work plan under `.cadence/`, with commitments, status, blockers, scoped authorization and completion evidence. Delegates report to its single writer.
- **Executor progress:** a long executor keeps an append-only ledger with one entry per meaningful step (branch, commit, PR, issue numbers) and resumes from it after an interruption, not from memory.
- **Item state:** the item's comments carry decisions and the stop point in the closed agent block, with a marker so a rerun updates instead of duplicating.
- Only what is pushed, committed or recorded on the item survives a device or session failure.

</details>
