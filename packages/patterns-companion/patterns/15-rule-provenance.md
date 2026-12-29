# 15. Rule provenance · Cadence companion

Base: [pattern 15](../../patterns/patterns/15-rule-provenance.md) · resource `cadence-patterns/patterns/15-rule-provenance.md` (pinned 0.6.0). See also [Layer](../../patterns/concepts/layer.md).

<details>
<summary>For agents · provenance in Cadence</summary>

- **Layers:** the one Cadence map is in the [Layer companion](../concepts/layer.md).
- **Reference format** in agent blocks: `rule: cadence-patterns/patterns/NN-slug.md · layer: protocol patterns`, or `rule: <package>:<path>#<section> · layer: <layer>`.
- **Stamp inputs:** package manifests record every resource as `{path, owner, sha256}`, and `patterns()` reports mode, versions and overlay.
- **Layer stamp (rule 4): planned.** No template of the implementation core writes a stamp yet ([Assistant template companion](../templates/assistant.md)). Until it does, a reference resolves through the installed pinned versions, and the gap is stated, not claimed as met.

</details>
