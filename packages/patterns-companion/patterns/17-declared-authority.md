# 17. Declared authority · Cadence companion

Base: [pattern 17](../../patterns/patterns/17-declared-authority.md) · resource `cadence-patterns/patterns/17-declared-authority.md` (pinned 0.6.0). It extends [pattern 5](../../patterns/patterns/05-describes-only-itself.md).

<details>
<summary>For agents · authority in Cadence</summary>

- **Status: planned.** The implementation core's `templates/agent.md` has one free-text section for authority, privacy, scope and failure rules. It does not yet use the three lists of the pattern (on its own / with confirmation and confirmer / never). Until it does, read that section as the declaration; anything it leaves undeclared is decided by its effect, as the pattern says.
- The entry point's work plan records **scoped user authorization**: a confirmation for one commitment, not a widening of the description.
- Each executor declares its own authority in its own description; this companion grants none.
- Host permissions (tool approval, repository rulesets) are the enforcement layer and may be stricter than a declaration. A blocked action is reported, not worked around.

</details>
