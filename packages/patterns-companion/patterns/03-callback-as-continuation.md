# 3. Callback is a continuation, not a notification · Cadence companion

Base: [pattern 3](../../patterns/patterns/03-callback-as-continuation.md) · resource `cadence-patterns/patterns/03-callback-as-continuation.md` (pinned 0.6.0).

<details>
<summary>For agents · callbacks in Cadence</summary>

- The base module `cards-and-callbacks` realises callback tickets for every Assistant built on the implementation core.
- A Flow's result lands on the item (comments, fields) where its next run looks; it asks for no callback.
- A saved comment is a result destination, not a wake signal. Before a dependent next step, define the callback or another persisted observation mechanism.

</details>
