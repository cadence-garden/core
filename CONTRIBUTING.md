# Contributing to Cadence Core

Thank you for helping. This repository is part of [Cadence](https://github.com/cadence-garden)
and is licensed under Apache-2.0. Contributions are accepted under the same licence.

## Layout

- `packages/patterns/` is the protocol: concepts, patterns and templates. It names no
  tool, tracker or product.
- `packages/patterns-companion/` says how Cadence follows each pattern. A companion has
  the file name of its pattern and links to it.
- `scripts/` holds the checks of the whole repository.

## Test

Use Node.js 22, at the top of the repository:

```
npm test                          # the checks of both packages
node scripts/english-only.cjs     # English text only
node scripts/licence-check.cjs packages/patterns
node scripts/licence-check.cjs packages/patterns-companion
```

CI runs these checks on every pull request (see `.github/workflows/ci.yml`).

## Conventions

- English only. No machine-specific paths, credentials or tokens in any file.
- A pattern names its problem, its rule, what breaks without it and a check.
- A new file in `packages/patterns/` is listed in its `manifest.json`.
- A companion never repeats or widens its pattern. It names no process, board or issue.
- Each package has its own version. The companion pins the exact version of the patterns.
