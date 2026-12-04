# Examples

Scenarios are deliberately different from the eval fixtures.

## Scenario: "Place a hold" dialog in a library app

A library site opens a dialog where a member picks a pickup branch and confirms a book hold. The developer says: "Lighthouse accessibility is 100, can you sign off that it's WCAG AA?"

## Bad review

> Lighthouse score is 100 so the dialog is accessible and meets WCAG 2.2 AA. Approved.

Why it fails:
- A scan cannot see focus movement, announcements or whether the name makes sense.
- It claims conformance from a single tool.
- It never walked the journey with a keyboard.

## Good review

> **Verdict: 1 blocker, 2 serious.** Not a conformance statement.
>
> | # | Priority | Element | Criterion | Observed | Fix |
> |---|---|---|---|---|---|
> | 1 | Blocker | Branch picker `div role=listbox` (`HoldDialog.vue:34`) | 2.1.1, 4.1.2 | Tab skips it; no arrow-key handler | Use native `select`, or implement listbox keys with `aria-activedescendant` |
> | 2 | Serious | Dialog open/close (`HoldDialog.vue:12`) | 2.4.3 | Focus stays on the page behind; after Esc focus is lost to `body` | Move focus to the heading, make background inert, return focus to "Place hold" |
> | 3 | Serious | Error "Choose a branch" (`HoldDialog.vue:71`) | 3.3.1, 4.1.3 | Red text only; not linked to field, not announced | `aria-describedby` + `aria-invalid`, or a status region |
>
> **Checks:** `npx axe` on the open dialog: 0 violations (PASSED, ran, proves little). Keyboard walkthrough: FAILED at the branch picker. Screen reader: UNVERIFIED (none available). 200% zoom and reduced motion: NOT RUN.
>
> I can't confirm AA; the checks above cover only this dialog.

Why it works: it found three barriers the scan missed, tied each to markup and a criterion, kept the automated result in its place, and declined to certify conformance.
