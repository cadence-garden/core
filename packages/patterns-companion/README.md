# Cadence Patterns · companion

**Companion to the protocol patterns in `packages/patterns`. Each file links to its pattern and adds in a collapsed block how the implementation core of Cadence realises it.**

## Boundary

| `patterns` | `patterns-companion` |
|---|---|
| *What* and *why*: idea, problem, rule, check | *How* the implementation core realises it: templates, creation Skills, base modules |
| Minimal example on abstract roles | File names and issue standards of the implementation core |
| Usable by an assistant in **any** system | Cadence-specific facts at layers 1–2 only |

**Test for every sentence:** if the pattern still works without it, but it says how Cadence implements it, it belongs here.

**Layering:** this companion is layer 1. It may name only the patterns and the implementation core (layer 2). Plants above it, the project and its boards realise the patterns in their own docs; they may narrow a pattern, never widen it. The build fails on a higher-layer name or a link to a mutable branch.

Some parts named here, such as `agent-create`, `skill-create`, `flow-create` and the templates for an agent, are not in the open packages yet, and Assistant Base does not load this companion yet.

## Scope

Every pattern 01–20 has a companion, plus the [Layer](concepts/layer.md) and [Gardener](concepts/gardener.md) concepts and the [Assistant](templates/assistant.md), [Flow](templates/flow.md), [Intent card](templates/intent-card.md) and [question card](templates/question-card.md) templates. The one Cadence layer map is in the [Layer companion](concepts/layer.md). Who fills a Skill card is defined once, in pattern 1.

## Package

The package is **data only**. `npm run build` writes `.tmp/npm-package` with `payload/cadence-patterns-companion/{README.md,concepts/*.md,patterns/*.md,templates/*.md}` and `package-manifest.json` in the `createPackage` schema (`files`: `path`, `owner`, `sha256`) plus `patternsOverlay` (companion path → its base under the `cadence-patterns/` mount). It pins `@cadence-garden/patterns` exactly. `npm test` pairs the companions with the patterns beside them.

A consumer mounts the patterns under `cadence-patterns/` and this companion under `cadence-patterns-companion/`. It loads the companion only when its pin equals the installed version of the patterns.

## Layout

`patterns/NN-<same slug as the pattern>.md`, `concepts/<slug>.md` and `templates/<slug>.md`:

1. `Base:` a link to the file in the patterns and its resource id under the `cadence-patterns/` mount;
2. a `<details><summary>For agents…</summary>` block with the realisation in Cadence.

## Licence

[Apache-2.0](LICENSE). See [NOTICE](NOTICE).
