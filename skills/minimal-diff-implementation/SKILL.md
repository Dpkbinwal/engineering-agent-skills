---
name: minimal-diff-implementation
description: "Use whenever you are about to edit code to fix a bug, add a small feature, change a message or adjust behaviour. Keeps the change to the smallest COMPLETE diff: everything the request needs (including updated tests and callers), and nothing it doesn't (no reformatting, renames, drive-by refactors or style changes in messy files). Not for explicitly requested refactors or cleanup tasks."
license: MIT
---

# Minimal Diff Implementation

## Purpose

Make the smallest change that fully does what was asked. Small makes it reviewable and reversible. Complete means it doesn't leave broken tests, stale callers or half-updated docs behind.

## When to use

- Any code edit for a bug fix, small feature, message change or behaviour tweak.
- Especially when the file you're editing is messy, inconsistent or "begging" to be cleaned up.

**Not for:** tasks where the user explicitly asks for a refactor, reformat, rename or cleanup. Then that is the change.

## Workflow

1. **State the change in one sentence** before editing: "Make username lookup case-insensitive." Everything in the diff must serve that sentence.
2. **Find everything the change requires** (the "complete" half):
   - the code path itself;
   - tests that assert the old behaviour and must be updated;
   - callers, types, docs or fixtures that reference what you change;
   - a new test for the new behaviour, where the project has tests.
3. **Edit in place, matching local style.** Follow the surrounding file's conventions (quotes, `var`/`const`, indentation, naming), even if you'd write it differently. A consistent messy file beats a half-modernised one.
4. **Don't touch what the sentence doesn't need:**
   - no reformatting, re-indenting or quote changes on lines you aren't otherwise changing;
   - no renames, moved functions or extracted helpers "while you're there";
   - no dependency upgrades or new abstractions;
   - no fixing other bugs you notice. Note them instead.
5. **Keep a follow-up list.** Write down tempting cleanups and other bugs you spotted. Report them; don't do them.
6. **Review your own diff** with `git diff` (or equivalent) before finishing:
   - every hunk traces to the one-sentence change;
   - no whitespace-only or formatting-only hunks;
   - tests that referenced old behaviour are updated.
   Revert anything that doesn't belong.
7. **Run the tests** and report the result with the diff size (see the [output template](references/output-template.md)).

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "This file is a mess; I'll tidy it while I'm here." | Formatting churn hides the real change from reviewers and causes merge conflicts. Note it as a follow-up. |
| "I'll convert this to modern syntax for consistency." | Consistency means matching the file as it is, not as you'd like it. |
| "Renaming this makes my change clearer." | Renames widen the blast radius to every caller. Not part of this task. |
| "I noticed another bug, I'll fix it too." | Unrequested fixes can change behaviour someone depends on. Report it separately. |
| "Smallest diff means I shouldn't touch the test." | Minimal means complete. A test asserting the old behaviour must change with the code. |
| "I'll add an abstraction so it's extensible later." | Speculative design is not minimal. Add it when a second use exists. |
| "My formatter rewrote the file automatically." | Revert the unrelated hunks, or format only your lines. |

## Output

Report: the one-sentence change, files changed with line counts (`git diff --stat`), tests updated or added, test result, and the follow-up list. Template in [references/output-template.md](references/output-template.md); examples in [references/examples.md](references/examples.md).

## Limits

- Some fixes genuinely need a wider change (a shared helper is wrong everywhere). Then say so, explain why the wider change is needed, and keep it to what that reason requires.
- If the project has an auto-formatter enforced in CI, follow the project's rule, but call out formatting-only changes separately.

## Related skills

- `implementation-planning`
- `test-driven-change`
- `code-review`
- `verification-before-completion`
