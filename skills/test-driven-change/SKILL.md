---
name: test-driven-change
description: "Use when adding or changing behaviour (a new feature, rule, validation, output format or API response) and you want the test to drive the code, or when asked 'do this test-first', 'TDD this', 'write the test first', 'add tests for the new behaviour'. Write the failing test, run it and show it fail for the right reason, make the smallest change to pass, run again, then refactor with tests green. Tests assert behaviour, not implementation. Not for locking in an already confirmed defect (use regression-test-capture) or for throwaway prototypes."
license: MIT
---

# Test-Driven Change

## Purpose

Let a failing test specify the new or changed behaviour, so the code is written to meet an observed requirement and the evidence that it works is a run you actually saw.

## When to use

- New behaviour: a feature, rule, validation, calculation, output format or endpoint.
- Changed behaviour: an existing rule or response is being altered on purpose.
- The user asks for test-first, TDD, or "tests for this change".

**Not for:** locking in a confirmed defect after the fix (`regression-test-capture`), exploratory spikes you will throw away, or code with no way to run tests (say BLOCKED).

## Workflow

1. **Find the test setup.** Locate the test runner command, an existing test next to the code, fixtures and naming style. Run the nearest existing test file once and record the command and its result as your baseline.
2. **Write the behaviour as examples** in plain words before code: given X, when Y, then Z, including one edge case and one failure case. Confirm these with the user if the rule is a business decision.
3. **Write one failing test** at the narrowest layer that proves the behaviour, using the public interface. Assert outputs and observable effects, not private calls or call counts.
4. **Run it and watch it fail (red).** Paste the command and the failure output. Check it fails because the behaviour is missing, not because of a typo, import error or bad fixture. If it passes immediately, the test proves nothing: fix the test or the assumption.
5. **Make the smallest change that passes.** Hard-code if that is the fastest honest path; the next test will force generality. No extra features, no speculative parameters.
6. **Run the test again (green),** then the surrounding suite. Paste the output. If something else broke, fix that before moving on.
7. **Repeat per behaviour:** next example, next red, next green. Keep each cycle small enough that a failure points at one change.
8. **Refactor only while green.** Remove duplication, improve names, simplify, running the suite after each step. Stop if a test goes red and revert that step.
9. **Final run and report** with the [template](references/output-template.md): tests added, the red output, the green output, full-suite result, and anything NOT RUN.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "I'll write the code first and the test after; same thing." | A test written after tends to confirm what the code does. Seeing it fail first proves the test can fail. |
| "I know it fails; no need to run it." | Unrun red is a guess. Many "failing" tests fail for the wrong reason or pass already. Run and paste. |
| "The test passes on the first run, great." | A test that never failed has not shown it can detect anything. Break the code or the expectation to see it fail. |
| "I'll mock the collaborator and assert it was called." | That tests wiring. Assert the observable result; mock only slow or external boundaries. |
| "I'll write all the tests, then all the code." | Big batches hide which change fixed what. One behaviour per red-green cycle. |
| "This change is too small to test." | Small rules are exactly where off-by-one and boundary mistakes live. Write the one-line test. |
| "I'll tweak the old test so it passes." | Change an old test only when the requirement changed, and say so. Never weaken it to fit the code. |
| "Tests were green earlier, so they still are." | Run after your last edit. State what you ran and when. |

## Output

A summary with the behaviours specified, the test names, the red output, the green output, the refactor notes and the full-suite result. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- If tests cannot run (missing tooling, services, credentials), write the tests, label them NOT RUN with the error, and never describe them as red or green.
- Passing tests show the specified examples hold, not that the specification is right; business rules still need confirmation.
- Flaky or slow tests: report the observed flakiness rather than re-running until green.

## Related skills

- `regression-test-capture`
- `minimal-diff-implementation`
- `implementation-planning`
- `verification-before-completion`
- `requirements-grill`
