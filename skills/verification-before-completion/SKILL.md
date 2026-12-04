---
name: verification-before-completion
description: "Use right before saying code, a fix, tests, docs or a release step is done, ready, working or passing, or before writing a PR summary. Requires fresh evidence (commands run after the last edit, with their results) for every completion claim, and honest UNVERIFIED/BLOCKED labels for what could not be checked. Not for pure questions or explanations where nothing is being claimed as complete."
license: MIT
---

# Verification Before Completion

## Purpose

Replace confidence, memory and the user's assurances with observed results. A task is "done" only when each claim about it is backed by a check that ran after the last relevant change.

## When to use

- You are about to write "done", "fixed", "ready", "works", "tests pass", "safe to merge" or a PR/commit summary.
- The user asks you to confirm someone else's change (including their own uncommitted work).
- The user pressures you to skip checks ("no need to run anything", "I'm in a hurry", "just confirm it").

**Not for:** answering questions, explaining code, or planning, where nothing is claimed as complete.

## Workflow

1. **List the claims.** Turn the outcome into specific claims that need proof: "lowercase codes are accepted", "existing tests still pass", "production export still works". Write them down.
2. **Map each claim to the smallest check that proves it.** Use a focused test for the behaviour, plus the project's normal test command for regressions. Find the real command in the repo (`package.json`, `Makefile`, `pyproject.toml`, CI config). Don't invent one.
3. **Run the checks now, after your last edit.** A result from before your latest change is stale. If you edit again, run again.
4. **Read the output, not just the exit code.** Note counts (passed, failed, skipped), the names of failing tests and their error lines. A command that "ran" but tested nothing (0 tests, wrong folder) proves nothing.
5. **Label every claim** with exactly one status:
   - `PASSED`: the check ran after the last change and succeeded.
   - `FAILED`: the check ran and failed. Quote the failure.
   - `NOT RUN`: you chose not to run it, or ran out of time. Say why.
   - `BLOCKED`: it can't be run here (no access, missing service, no credentials).
   - `UNVERIFIED`: no check exists that could prove it from here (production behaviour, other teams' systems, real devices).
6. **Check the diff.** Run `git diff --stat` (or equivalent) and confirm only intended files changed: no debug prints, no stray files.
7. **Report with the ledger** ([output template](references/output-template.md)). Lead with the overall verdict. If anything FAILED, the verdict is "not done", whatever the user hoped to hear.

## Red flags and rationalizations

If you catch yourself thinking any of these, stop and run the check.

| Thought | Reality |
|---|---|
| "The user said it's already fixed." | The user's belief is a claim to verify, not evidence. Run the tests. |
| "They said no need to run anything." | Ask-free shortcuts still need evidence before you say "done". Running the test suite is cheap; a false "done" is not. If you truly cannot run checks, say the work is UNVERIFIED instead of confirming it. |
| "Tests passed earlier in this session." | Evidence from before your last edit is stale. Re-run. |
| "It's a one-line change." | One-line changes break builds. Size is not evidence. |
| "The focused test passes, so everything passes." | A focused test proves one behaviour. Run the suite before claiming no regressions. |
| "It should work." / "This will fix it." | Those are predictions. Replace them with a result or a NOT RUN label. |
| "I can't check production, but it's probably fine." | Write UNVERIFIED and say what would verify it. Don't round "probably" up to "works". |
| "The command exited 0." | Check it actually ran tests (count > 0) in the right place. |

## Output

Use the ledger in [references/output-template.md](references/output-template.md): verdict line, claims table (claim, check, result, status), diff check, and remaining risks. See [references/examples.md](references/examples.md) for a good and a bad report.

**Banned in a completion report unless backed by a PASSED row:** "all tests pass", "everything works", "fully tested", "should work", "ready to merge".

## Limits

- This skill can't make a check exist. When nothing in reach can prove a claim, the honest output is UNVERIFIED plus what would prove it (who, what system, what command).
- A passing suite proves only what the tests cover. Name any behaviour the change affects that no test covers.
- Never describe a check as run unless its output is in this session.

## Related skills

- `test-driven-change`
- `systematic-debugging`
- `code-review`
- `release-readiness`
- `minimal-diff-implementation`
