# Engineering Agent Skills

A portable, senior-engineer-oriented collection of Agent Skills for disciplined software delivery.

**Goal:** help coding agents reason from repository evidence, preserve behavior, make focused changes, test failure paths, and report what was actually verified.

This is a proposed independent skill collection. It is not affiliated with Matt Pocock, the Superpowers project, Anthropic, OpenAI, or any other referenced project.

## Design principles

1. **Evidence before assumptions** — inspect code, contracts, tests, and runtime evidence.
2. **Small complete changes** — avoid unrelated cleanup and speculative abstractions.
3. **Behavior before implementation** — make acceptance criteria and invariants explicit.
4. **Failure paths matter** — consider permissions, retries, concurrency, partial failure, and recovery.
5. **Verification before claims** — distinguish passed, failed, skipped, blocked, and unverified.
6. **Risk-based workflow** — scale process to the change; do not run all 25 skills for every task.
7. **Portable by design** — use the open Agent Skills folder format and avoid client-specific frontmatter.

## What's included

- `skills/` — 25 individual skills, each with a `SKILL.md`.
- `docs/CATALOG.md` — skill descriptions and activation guidance.
- `docs/WORKFLOWS.md` — recommended end-to-end skill chains.
- `docs/DEPENDENCIES.md` — dependency map and invocation boundaries.
- `docs/COMPETITIVE-LANDSCAPE.md` — existing projects and differentiation.
- `.claude-plugin/` — Claude Code plugin and marketplace manifests.
- `evals/` — pressure scenarios, a manual evaluation rubric, and a sample `shop-api` fixture project used by the eval harness.
- `scripts/validate-skills.py` — local validation: frontmatter, names, description length, related-skill references, broken links and eval coverage (`--strict` makes missing evals fail).

## Install

### Claude Code (plugin)

This repository is a Claude Code plugin marketplace. In an interactive `claude` session, run:

```
/plugin marketplace add Dpkbinwal/engineering-agent-skills
/plugin install engineering-agent-skills@engineering-agent-skills-dev
```

Restart Claude Code if prompted. Then confirm it worked:

- `/plugin` lists **engineering-agent-skills** under **Installed**.
- Typing `/engineering-agent-skills:` autocompletes the skills, e.g. `/engineering-agent-skills:systematic-debugging`.
- Skills also activate on their own when a task matches, e.g. asking Claude to debug a failing test.

To install from a local clone instead, pass the folder path: `/plugin marketplace add <path-to-this-repo>`.

To update: `/plugin marketplace update engineering-agent-skills-dev`.
To remove: `/plugin uninstall engineering-agent-skills@engineering-agent-skills-dev`, then `/plugin marketplace remove engineering-agent-skills-dev`.

### Other agents (manual copy)

See Quick start below: copy the skill folders you need into your agent's skills directory.

## Quick start

1. Choose only the skills relevant to your task.
2. Copy the desired skill folder(s) into the skills directory supported by your coding agent (Claude Code users can use the plugin install above instead).
3. Read the target client's current documentation for its exact skill discovery path and invocation behavior.
4. Start with `engineering-router` for a new task, or invoke a specialist skill directly.
5. Keep project-specific rules in the repository's own `AGENTS.md`, `CLAUDE.md`, or equivalent instructions. These skills are deliberately generic.

The Agent Skills format is portable, but client discovery paths and features differ. Do not assume that installing a folder in one location enables it in every agent.

## Suggested first workflow

`requirements-grill` → `codebase-onboarding` → `domain-modeling` → `change-impact-analysis` → `implementation-planning` → `test-driven-change` → `minimal-diff-implementation` → `code-review` → `verification-before-completion`

Skip steps that do not apply. For a small, clear bug fix, `systematic-debugging` → `regression-test-capture` → `verification-before-completion` may be enough.

## Validate

Run:

```bash
python scripts/validate-skills.py
```

For conformance to the official format, also use the official `skills-ref validate` tool if installed:

```bash
skills-ref validate skills/requirements-grill
```

## Important limitations

These skills are instructions, not a guarantee of correctness. They do not independently provide repository access, test execution, database access, issue tracker access, or deployment permissions. The host agent must have the relevant tools and permissions. A skill must never claim it ran a check that it did not run.

## License

MIT. See `LICENSE`.
