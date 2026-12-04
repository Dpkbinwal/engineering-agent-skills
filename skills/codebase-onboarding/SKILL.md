---
name: codebase-onboarding
description: "Use when entering an unfamiliar repository or subsystem before changing it, and whenever asked 'how does this project work?', 'where do I start?', 'walk me through this codebase', 'how do I run/test this?' or 'where is X handled?'. Finds entry points, runs the real build and test commands, traces one request end to end, and returns a short evidence-backed map that separates confirmed facts from inference. Not for a repo you already know well or a one-line fix in a file you have open."
license: MIT
---

# Codebase Onboarding

## Purpose

Build a small, evidence-backed map of the slice of the system the task touches, so later work rests on what the code and commands actually do rather than on folder names and READMEs.

## When to use

- First contact with a repository, service or module you are about to change, review or debug.
- Someone asks "how does X work here?", "how do I run this?" or "where should this go?".
- Docs and code seem to disagree and you need ground truth.

**Not for:** repos you already mapped this session, or trivial edits where the file and its tests are already in front of you.

## Workflow

1. **Read the orientation files first:** README, CONTRIBUTING, `AGENTS.md`/`CLAUDE.md`, manifest (`package.json`, `pyproject.toml`, `go.mod`, `pom.xml`), CI config. Record the stated build, test and run commands with file:line.
2. **Find the entry points** by search, not by folder name: `main`, server bootstrap, route tables, CLI command registries, job schedulers, queue consumers. List each with file:line.
3. **Run the commands.** Install, build and run the narrowest test target. Paste the exact command and the last lines of output. If a command fails or cannot run (no network, missing secret), record it as BLOCKED or NOT RUN with the error text; do not skip to "should work".
4. **Trace one real request or job end to end** for the area in scope: entry point, validation, business logic, persistence, outbound calls, response. Write each hop as `file:line -> file:line`. One traced path beats a tour of every directory.
5. **Map the structure that matters:** modules and their dependency direction, where config and secrets are read, generated code (do not edit), data stores and the code that owns each, external services called, and who owns what (CODEOWNERS, git log for the directory).
6. **Locate the tests:** where unit, integration and end-to-end tests live, which one covers your traced path, and how long the suite takes.
7. **Label every claim:** CONFIRMED (read the line or ran the command), INFERRED (reasoned from names or structure), UNKNOWN (open question with who can answer).
8. **Report the map** using the [template](references/output-template.md): at most about one page, with file paths, commands that worked, and open questions. Make no edits unless asked.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "The README says `npm test` works." | READMEs rot. Run it and paste the output, or label it NOT RUN. |
| "The `services/` folder is obviously the business logic." | Folder names are intent, not behaviour. Follow an actual call path. |
| "I'll read every file to be safe." | That produces an essay, not a map. Follow one execution path, then widen only where the task needs it. |
| "I can't run the tests, so I'll describe what they probably do." | Say BLOCKED with the error. A guessed result presented as fact is worse than a gap. |
| "This looks like standard MVC, so I know the layout." | Framework conventions get bent. Confirm each layer with a file:line. |
| "The build passed once; the environment is fine." | Note the exact versions, flags and env vars used so someone else can repeat it. |
| "I'll fix this obvious bug while I'm exploring." | Onboarding is read-only. Record the bug as a finding. |
| "Generated and vendored code is just noise." | Name it in the map so nobody edits it by hand. |

## Output

A one-page subsystem map: working commands, entry points, one traced path, modules and data stores, tests, and open questions, each labelled CONFIRMED, INFERRED or UNKNOWN. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- Static reading cannot show runtime behaviour such as feature flags, production config or data volumes. Say so when it matters.
- Commands needing credentials, network or services you lack are reported as BLOCKED, not guessed.
- Code in other repositories can be listed as a dependency, not mapped.
- A map is a snapshot of the commit you read; state the commit or date.

## Related skills

- `domain-modeling`
- `change-impact-analysis`
- `implementation-planning`
- `systematic-debugging`
- `code-review`
