---
name: regression-test-capture
description: "Use after reproducing or fixing a bug, and whenever asked to 'add a regression test', 'make sure this never comes back', 'write a test for this bug' or 'cover this fix'. Writes the test at the boundary where the user sees the failure, names it after the bug, shows it failing on the old code and passing on the fix, and covers neighbouring inputs. Not for new-feature tests written before implementation (use test-driven-change)."
license: MIT
---

# Regression Test Capture

## Purpose

Turn a fixed bug into a test that would have caught it and will catch it again. The test earns its place only if it fails without the fix and passes with it, at a level that reflects what a user or caller actually experienced.

## When to use

- A bug was just reproduced or fixed and nothing yet guards it.
- Someone says "add a regression test", "make sure this never regresses" or "cover this fix".
- A hotfix is going out and the test is "to follow".

**Not for:** tests for new behaviour written ahead of code (use `test-driven-change`).

## Workflow

1. **Restate the bug as behaviour.** One sentence in user terms: "searching for 'Zoë' returns nothing, though 'Zoe' works". Cite the reproduction (command, input, output) and the root cause as file:line. If neither exists, run `systematic-debugging` first.
2. **Choose the boundary.** Start at the highest level that still runs quickly and exercises the failing mechanism: HTTP handler, CLI call, public function or rendered component, not the private helper where the fix happened. Go lower only if the higher level cannot be made deterministic. Record the choice and why in one line.
3. **Find the existing test home.** Locate the nearest test file and its fixtures/helpers (`Glob`, then open one test). Match its style and run command. Do not invent a new framework or layout.
4. **Name the test after the bug.** `test_search_matches_accented_names`, not `test_search_fix` or `test_issue_482`. A failure message should tell a stranger what broke.
5. **Write it around the failing input.** Use the exact data shape from the report (reduced to the minimum), assert the user-visible outcome, and avoid mocks of the mechanism that failed. A mock that returns the "fixed" answer proves nothing.
6. **Prove red.** Run the test against the unfixed code (stash the fix or checkout the parent commit). Record the command and the failing assertion line. Show it fails for the stated reason, not an import error or typo.
7. **Prove green.** Restore the fix and run the same command; record the pass. Then run the surrounding test file or suite for collateral damage.
8. **Add the neighbours, not a pile.** Add the boundary and sibling cases the same cause affects (empty input, the other region, the second code path, the retry), kept in one parametrised test where the project allows.
9. **Check determinism.** Run the new test several times (or use the project's flake tool); freeze clocks, seed randomness, avoid network and shared state. Do not weaken or delete an existing assertion to make the suite pass.
10. **Report with the [capture template](references/output-template.md).** If red/green proof was impossible, say why and mark it UNVERIFIED.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "The test passes, so it's good." | A test that never failed may not test the bug. Show it red on the old code. |
| "I'll unit test the helper I changed." | If users hit the bug through an endpoint, a helper test misses wiring mistakes. Test the boundary. |
| "Mock the database, it's faster." | If the bug lived in the query or serialisation, the mock hides it. Mock only what did not fail. |
| "Reverting the fix to show red is overkill." | It takes one command and is the only proof the test bites. |
| "Name it after the ticket." | Ticket numbers explain nothing in a failure log. Name the behaviour. |
| "One test for the reported input is enough." | The cause usually hits sibling inputs. Add the neighbours the cause touches. |
| "It fails sometimes, add a retry." | A flaky regression test is a second bug. Remove the time, order or network dependency. |
| "The existing test was wrong, I changed its expected value." | Prove it with the spec or report. Otherwise you may have encoded the bug. |

## Output

The test, a one-line boundary rationale, red and green command output, neighbour cases, and any limitation. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- You can prove red and green only where you can run the code and the old version. If the environment, data or service is out of reach, mark the proof BLOCKED or NOT RUN with the reason, and give the command someone else should run.
- A passing regression test shows this bug is covered, not that the area is. Name any adjacent behaviour left untested.
- Never paste test output that did not come from this session.

## Related skills

- `systematic-debugging`
- `test-driven-change`
- `incident-to-regression`
- `verification-before-completion`
- `minimal-diff-implementation`
