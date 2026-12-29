# Versioned protocol · Cadence companion

Base: [pattern 10](../../patterns/patterns/10-versioned-protocol.md) · resource `cadence-patterns/patterns/10-versioned-protocol.md` (pinned 0.6.0).

<details>
<summary>For agents · dependency adoption checklist</summary>

1. Select the reviewed protocol artifact/version and record its digest plus the compatible companion revision.
2. Keep protocol and extension distribution separate. Review who receives the installed package files.
3. In a separately authorized consumer change, define actual instruction loading for request routing, card preparation, queue processing and continuation.
4. For assistant/Skill creation, validate generated descriptions and templates against the selected version. A package reference alone is not a loading or enforcement mechanism.
5. Verify an actual owner-routed call, nested callback, separate later request, completion-only quiet waiting and Gardener-marked Emergency next-slot behavior.
6. Record configured, loaded, executed and verified states separately. Do not infer deployment, scheduler activation or runtime qualification from package availability.

This repository change prepares instructions only. It does not install dependencies in the entry point, the implementation core or existing agents.

</details>
