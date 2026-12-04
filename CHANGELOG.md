# Changelog

This project follows [Semantic Versioning](https://semver.org/). Skill behaviour changes that affect benchmark results count as minor versions; description-only trigger tuning counts as a patch.

## [Unreleased] (toward 0.5.0)

### Added
- **Eval harness** on Claude Code's built-in `claude plugin eval`. Each case runs with and without the plugin, graded by deterministic checks and a Haiku judge.
  - `evals/fixtures/shop-api` (seeded latent bugs) and `evals/fixtures/shop-platform` (consumers hidden in jobs, webhooks, deploy config, generated clients).
  - 21 cases in `evals/cases/`: 3 per flagship skill, 3 router cases, and 3 should-not-trigger cases.
  - `evals/harness/build_cases.py` generates each case's scaffold from the fixtures; `--check` runs in CI.
  - `evals/harness/report.py` writes `docs/BENCHMARKS.md`, keeping only the newest result for each case.
- `scripts/setup-wsl-evals.sh` and `scripts/run-bash-evals.sh` for running the cases that need Bash, under WSL2 or Linux (smoke, check and gate modes).
- `.claude-plugin/plugin.json` and `marketplace.json`, so the repo installs as a Claude Code plugin.
- Quality standard and the "no eval answers in skills" rule in `CONTRIBUTING.md`.
- CI checks: validator, generated-scaffold freshness, fixture test suite.

### Changed
- Rewrote the five flagship skills to the quality standard:
  - `verification-before-completion`
  - `systematic-debugging`
  - `minimal-diff-implementation`
  - `requirements-grill`
  - `change-impact-analysis`

  Each now has trigger-focused descriptions, workflows with observable outputs, rationalization tables, and `references/` with templates and examples. The examples use scenarios different from the evals.
- `requirements-grill`: the description now triggers on plain feature requests ("add X"). Before the rewrite it never loaded on them.
- Rewrote `engineering-router` with risk signals, a type × risk route table, and a short routing note.
- Rewrote the remaining 19 skills to the same structure, each with `references/`. They stay marked *experimental* until each has its own eval cases.
- The validator now checks description length, related-skill targets, broken links and eval coverage (`--strict`).

### Fixed
- Removed the reference to the non-existent `engineering-retrospective` skill.
- The fixture's `npm test` script now works on Node 24.

## [0.1.0]

- Initial scaffold: 25 template skills, docs, eval scenario table, basic validator.
