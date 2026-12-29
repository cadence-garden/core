# 1. Single entry through the owner · Cadence companion

Base: [pattern 1](../../patterns/patterns/01-single-entry-through-owner.md) · resource `cadence-patterns/patterns/01-single-entry-through-owner.md` (pinned 0.6.0).

<details>
<summary>For agents · owner routing in Cadence</summary>

- Rule 5 of the pattern is the **only home** of the rule on who fills a Skill card: the immediate parent fills it, and for a one-off run the entry point (the Gardener) is that parent. It fills the card and sends card and inputs to the Skill's owner Assistant, which validates and runs it. The implementation core and every higher layer point to that rule; none restates or changes it.
- A root Assistant can own Skills directly. Then the root is the immediate parent.
- Process plants realise this pattern in their own docs; they may narrow it, never widen it.

</details>
