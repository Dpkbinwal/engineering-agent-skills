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

## How skills get picked

You don't call skills from code. The coding agent sees each skill's one-line `description` and loads the full `SKILL.md` when a task matches it. For larger tasks, `engineering-router` classifies the work, counts risk signals (money, contracts, irreversible changes, unclear requirements) and names the smallest set of skills to run. You can always name a skill directly ("use systematic-debugging"). Every route ends with `verification-before-completion`.

At rest, 25 skills cost roughly one line of context each.

## Evidence

Skills are benchmarked by running the same task with and without them (see [docs/BENCHMARKS.md](docs/BENCHMARKS.md) and [evals/README.md](evals/README.md)).

- **Flagship (have eval cases):** `engineering-router`, `requirements-grill`, `change-impact-analysis`, `systematic-debugging`, `minimal-diff-implementation`, `verification-before-completion`.
- **Experimental:** the other 19. They follow the same quality standard, but their benefit isn't proven yet.

Early findings, reported honestly:
- Strong models already do plain impact analysis well, so `change-impact-analysis` shows little gain there.
- `requirements-grill` matters mostly because, without it, agents invent business rules for feature requests.
- The cases that need a shell (verification, debugging, minimal diff) run under Linux/WSL2 and are still pending.

## What's included

- `skills/` — 25 individual skills, each with a `SKILL.md` and `references/` (output templates, worked examples, checklists).
- `docs/CATALOG.md` — every skill with its area, status and purpose.
- `docs/BENCHMARKS.md` — with/without results from the eval harness.
- `docs/WORKFLOWS.md` — recommended end-to-end skill chains.
- `docs/DEPENDENCIES.md` — dependency map and invocation boundaries.
- `docs/COMPETITIVE-LANDSCAPE.md` — existing projects and differentiation.
- `.claude-plugin/` — Claude Code plugin and marketplace manifests.
- `evals/` — eval harness on `claude plugin eval`: fixture repos, cases with graders, scaffold builder and report generator.
- `scripts/setup-wsl-evals.sh`, `scripts/run-bash-evals.sh` — set up and run the shell-using eval cases on WSL2/Linux.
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

## Typical routes

| Task | Route |
|---|---|
| Typo or trivial edit | edit → `verification-before-completion` |
| Clear bug | `systematic-debugging` → `regression-test-capture` → `verification-before-completion` |
| Feature with open business rules | `requirements-grill` → `change-impact-analysis` → `implementation-planning` → `test-driven-change` → `minimal-diff-implementation` → `code-review` → `verification-before-completion` |
| API/event field change | `change-impact-analysis` → `api-contract-review` → `release-readiness` → `verification-before-completion` |

The full table is in [skills/engineering-router/SKILL.md](skills/engineering-router/SKILL.md).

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
