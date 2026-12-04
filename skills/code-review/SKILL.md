---
name: code-review
description: "Use when asked to review a diff, pull request, patch or branch, or to answer 'is this ready to merge?', 'any issues with this change?', 'LGTM?' or 'review my code'. Reads the full change against its stated purpose, orders findings by severity (correctness and security first), cites file:line with a concrete failure scenario for each, separates blocking from nit, and hands specialist areas to the matching review skills. Not for implementing fixes unless asked, or for reviewing a design before any code exists."
license: MIT
---

# Code Review

## Purpose

Act as an independent reviewer who finds the defects that would hurt users or maintainers, proves each with a scenario, and gives a clear merge verdict. A review that lists style opinions while missing a data-loss bug has failed.

## When to use

- A diff, PR, patch or branch needs review, or someone asks "any issues?" or "ready to merge?".
- The author says "small change, just LGTM it", or is under time pressure.
- You are asked to review your own recent work with fresh eyes.

**Not for:** writing the fix (unless asked), or reviewing a design with no code yet (use `implementation-planning`).

## Workflow

1. **Learn the intent.** Read the PR description, ticket or request, and write one sentence on what the change should do. If the intent is unclear, that is the first finding or question.
2. **Read the whole diff plus its surroundings.** Run `git diff --stat`, open every changed file in full, and read the callers and callees of every changed function. Note files you did not open as out of scope.
3. **Sweep for correctness first.** Check logic against intent: off-by-one, null or empty input, error paths that swallow failures, state transitions, concurrency and ordering, timezone and rounding, resource leaks, retries that duplicate effects.
4. **Sweep for security and data safety.** Authorization on every new path, user input reaching queries, files or shell, secrets in code or logs, destructive operations without guards. For depth, delegate (step 7).
5. **Check the tests against the changed behaviour.** For each behaviour change, find the test that would fail if it were reverted (file:line) or record "no test". Look for assertions that cannot fail and mocks that hide the change.
6. **Write each finding in the [finding format](references/output-template.md).** Severity, file:line, the failure scenario (concrete input or sequence and what goes wrong), impact, and a fix direction. If you cannot name a scenario, it is a question or a nit, not a defect. Re-open each cited line to confirm it exists and says what you claim.
7. **Delegate specialist areas instead of repeating them.** Contracts, schemas and responses go to `api-contract-review`; auth, input and secrets to `security-boundary-review`; migrations and SQL to `database-change-review` and `migration-safety-review`; query cost to `query-performance-review`; timeouts and retries to `resilience-review`; UI to `ui-quality-review` and `accessibility-review`; unknown consumers to `change-impact-analysis`. Summarise their result in one line each.
8. **Classify and order.** Blocking (must fix before merge: wrong results, data loss, security holes, broken contract, missing test for risky logic), Should-fix, and Nit (taste, naming, formatting). List by severity. If any Blocking item exists, keep nits to a short footnote or omit them.
9. **Give the verdict.** Approve, Approve with comments, or Request changes, with the review scope: files read, files not read, tests run or NOT RUN.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "It's a small diff, LGTM." | Small diffs ship the worst outages. Read the callers, not just the changed lines. |
| "The author is senior." | Review the code, not the person. |
| "CI is green." | CI checks what tests assert. Find what the tests do not cover. |
| "I'll flag the naming and formatting issues." | Not while a correctness bug is open. Style noise buries the finding that matters. |
| "This looks wrong, I'll write it as a finding." | Without a concrete failing input and a verified file:line, it is a question. |
| "Security and schema checks are somebody else's job." | Then name the skill or person who owns them and say they are pending. Do not mark them clear. |
| "I'll just fix it myself while I'm here." | A review reports. Unrequested edits hide the finding and change the diff under review. |
| "Looks fine overall." | State what you read and ran. "Overall" with no scope hides gaps. |

## Output

Verdict first, then findings ordered by severity, then test gaps, delegated reviews and scope. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- You review what is in front of you. Behaviour in other repos, production data, and runtime configuration is UNVERIFIED unless shown.
- Do not state that tests pass unless you ran them in this session (use NOT RUN). If you could not open a file or see a diff hunk, mark it BLOCKED and say so in the scope line.
- A review lowers risk; it does not prove absence of bugs. Do not write "no issues" without the scope that supports it.

## Related skills

- `change-impact-analysis`
- `api-contract-review`
- `security-boundary-review`
- `database-change-review`
- `verification-before-completion`
