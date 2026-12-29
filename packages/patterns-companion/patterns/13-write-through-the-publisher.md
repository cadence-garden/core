# 13. Write through the Publisher · Cadence companion

Base: [pattern 13](../../patterns/patterns/13-write-through-the-publisher.md) · resource `cadence-patterns/patterns/13-write-through-the-publisher.md` (pinned 0.6.0). See also [Publisher](../../patterns/concepts/publisher.md).

<details>
<summary>For agents · Publisher in Cadence</summary>

- The Publisher Assistant and its Skills come from a plant above the implementation core; this companion names none. Process plants realise this pattern in their own docs; they may narrow it, never widen it.
- **Verification:** a Publisher capability's *status* becomes `verified-in-run` (run reference, date) after a real run. A completion claim about the current write still needs its own read-back in the same turn. No test writes.
- Apply the [soft duplicate check](08-card-queues.md) before each write.

</details>
