# Nested delegation · Cadence companion

Base: [pattern 9](../../patterns/patterns/09-nested-delegation.md) · resource `cadence-patterns/patterns/09-nested-delegation.md` (pinned 0.6.0).

<details>
<summary>For agents · prepare a nested request</summary>

The Assistant executing a Skill remains the caller of any nested operation. Prepare the intended operation, selected input references, context, bounds and expected result for the receiving branch owner. That branch resolves the immediate Skill owner and prepares its actual input card. Do not construct an alternate direct-execution path.

Decide callback need for this particular delegation. A Flow-triggered parent can still need a nested result before QA or review. If the result is stored in an issue comment, define the actual callback or other persisted observation mechanism that resumes the dependent step.

The caller predeclares the continuation. A Publisher returns actual saved references and limitations into the supplied callback; it does not invent an instruction to run an unrelated Skill. The receiving caller validates the outcome and fills the continuation Skill's input through its owner. Incomplete publication cannot be treated as a successful draft-review input.

Keep original-request identity and immediate return destination distinct. A child returns to its caller; the parent owns completion and reporting of its own request. A human-facing progress preference does not replace the internal continuation contract.

</details>
