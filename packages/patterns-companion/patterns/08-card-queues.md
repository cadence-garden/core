# Card queues · Cadence companion

Base: [pattern 8](../../patterns/patterns/08-card-queues.md) · resource `cadence-patterns/patterns/08-card-queues.md` (pinned 0.6.0). This guide applies the agreed model to an execution context. It does not register queues or activate a host.

<details>
<summary>For agents · queue responsibilities</summary>

## Incoming worker

Retain the original request and its caller, related-card references, selected inputs, scope, result destination and callback/progress preferences. Correlate it with prior cards, decisions and outcomes. Add only attributed context; retain the source and distinguish facts from a worker's interpretation.

Do not merge later requests into the active request. If the same item receives more instructions, keep the new card queued. After the first outcome, attach its relevant result to the later card's context. Preserve each caller's distinct obligations. The owner's execution logic validates the enriched input when taking that card.

Emergency must carry the originating Gardener's designation. The worker routes it to the next eligible slot; it cannot promote ordinary traffic itself. This rule does not authorize active-operation interruption.

## Outgoing worker

Retain outgoing request/result/callback cards and their exact destinations. Keep completion separate from progress. Default completion-only subscriptions must not receive pending/queue-position wakeups. An internal queue observation is not a result callback.

## Executor and context

One run has its own chat or equivalent execution context, an executor and distinct inbound/outbound responsibilities. Reading these instructions does not itself spawn those workers or provide shared memory. Use the consumer's actual supported transport and storage; report unavailable capability explicitly. Context may be assembled while the executor is busy, but cannot silently overwrite active input.

## Soft duplicate check

Base: [soft duplicate check](../../patterns/concepts/queue.md#soft-duplicate-check). Decision: no hard duplicate-action guard for now — a lock or claim risks blocking everything. Reasonable behavior: if no comment/result with this run's marker exists on the item, do the work; if one exists, update or merge into it quietly so the user sees no duplicate. Markers live in the comment's closed agent block. The Publisher applies the check on write (see [13](13-write-through-the-publisher.md)). A Skill may still return an input as invalid when it is already claimed by another run (input-integrity validation); that is not a lock.

Hard locks, restart deduplication, exact delivery acknowledgements, storage schemas and fairness remain additional contracts to resolve. Do not invent guarantees from the conceptual queue model.

</details>
