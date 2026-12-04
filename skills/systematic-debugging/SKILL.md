---
name: systematic-debugging
description: "Use when something behaves wrongly: a bug report, a customer complaint, an error, a failing or flaky test, or a request to 'just patch' a symptom. Reproduce first, find the root cause that explains every symptom, then fix it at the cause with a regression test. Also use when a report can't be reproduced. Not for adding new features or for code that already works as intended."
license: MIT
---

# Systematic Debugging

## Purpose

Find and prove the root cause before changing code. A fix that makes one symptom disappear without explaining the others is a guess.

## When to use

- A bug report, support ticket or customer complaint ("X is rejected", "the total was wrong").
- An error, stack trace, failing test, or a test that "only fails sometimes".
- The user asks for a specific workaround ("just bump the expiry", "add a retry", "skip that test").

**Not for:** new features, refactors, or questions where nothing is broken.

## Workflow

1. **Write down the symptom precisely.** What input, what was expected, what happened, when and for whom. Note facts the report gives you (dates, codes, amounts). They are often the clue.
2. **Reproduce it before touching code.** Use the smallest thing that shows the failure: a test, a one-line script, a REPL call with the reported inputs. Record the command and its output.
   - If you can't reproduce it, stop and go to step 7.
3. **List hypotheses.** Write 2–4 possible causes, each with what evidence would confirm or rule it out. Include "the report is wrong or incomplete".
4. **Test the hypotheses, cheapest first.** Read the code path end to end, add a temporary log or assertion, narrow the input, compare a working and failing case. Change one thing at a time. Keep notes of what you ruled out.
5. **Prove the root cause.** State it in one sentence and check it explains *every* symptom, including the ones not in the report (other inputs and other dates hit by the same cause). If it explains only some, keep going.
6. **Fix at the cause, with a regression test.**
   - Write a test that fails on the current code for the root cause, not just the reported instance.
   - Fix the cause, not the symptom: change the faulty logic, not the data or a special case for one input.
   - Run the test (now passing) and the full suite.
   - If three fix attempts fail, stop patching. Your model of the bug is wrong, so go back to step 3.
7. **Can't reproduce?** Don't change code on speculation. Report what you tried and what the code actually produces for the stated inputs, then ask for the specific evidence that would let you reproduce it (ids, exact values seen, logs, time, environment).
8. **Report.** Use the [debug report template](references/output-template.md): symptom, reproduction, root cause, why it explains everything, fix, test evidence, blast radius.

## When the user asks for a workaround

If the user demands a specific patch ("bump the expiry", "add a retry", "skip the test"):

1. Spend a few minutes finding the real cause anyway. It is usually quick and changes the advice.
2. Tell them plainly what the workaround hides, and who else the real bug affects ("this hides a timezone bug that also breaks bookings for every other region").
3. Offer the root-cause fix. If they still want the workaround, apply it, but put the underlying bug in the report and don't call it fixed.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "I can see the bug; no need to reproduce." | Then reproducing takes one minute and proves it. Skipping it is how wrong fixes ship. |
| "The user told me what to change." | They described a remedy, not a cause. Find the cause, then advise. |
| "Changing the data/config makes it go away." | Data edits hide logic bugs. Ask why the logic failed for this data. |
| "It's flaky; add a retry." | Flakiness is a timing, ordering or environment bug. Preserve the failure evidence and find the race. |
| "I'll try a few changes and see what sticks." | One hypothesis, one change, one observation. Random changes destroy evidence. |
| "The fix works for the reported case." | Does the cause affect other inputs? Test those too. |
| "I couldn't reproduce it, so I'll harden the code anyway." | Changing working code on a hunch adds risk without fixing anything. Report and ask. |
| "Third attempt failed; one more tweak." | Three failures mean the mental model is wrong. Return to hypotheses. |

## Output

See [references/output-template.md](references/output-template.md) and the worked examples in [references/examples.md](references/examples.md).

## Limits

- You can only debug what you can observe. If logs, data or environments are out of reach, say which evidence is missing and who has it.
- State confidence honestly: "confirmed by reproduction" differs from "consistent with the code but not reproduced".
- Never describe a reproduction or test run that isn't in this session's output.

## Related skills

- `regression-test-capture`
- `test-driven-change`
- `minimal-diff-implementation`
- `verification-before-completion`
- `incident-to-regression`
