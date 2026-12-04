---
name: ui-quality-review
description: "Use when building or reviewing a screen, form, list, dialog or flow and asked 'does this UI look right?', 'review this page/component', 'is this ready to ship?', or when a form submits twice, a spinner never ends, a list looks broken when empty or long, or a page breaks on mobile. Walks every state (loading, empty, error, partial, success, disabled), submit and retry behaviour, validation, long content and responsive layout, and records what was actually run. Not for deep keyboard/screen-reader audits (use accessibility-review) or backend-only changes."
license: MIT
---

# UI Quality Review

## Purpose

Review the interface as a complete workflow with every state, not as the happy-path screenshot. Findings are tied to a component, a state and a way to reproduce it.

## When to use

- A new or changed screen, form, table/list, dialog, wizard, or settings page is ready for review or about to ship.
- Reports such as "button can be double-clicked", "stuck on loading", "blank page when there's no data", "layout breaks with a long name", "works on desktop only".
- Someone says "it looks fine in the mockup" or "I tried it once and it worked".

**Not for:** a keyboard or screen-reader audit (use `accessibility-review`), or a change with no user-facing surface.

## Workflow

1. **Find the conventions first.** Open the nearest existing screen of the same kind and note its components, tokens, spacing, copy tone and data-fetching pattern (file paths). Deviations from it are findings; unrelated redesign is not.
2. **Write the state matrix** for each component that fetches or submits. One row per state: initial/loading, empty, error (network, 4xx, 5xx), partial (some items failed or missing), success, disabled/read-only, stale/refreshing. For each cell, cite the code branch (`file:line`) or write MISSING.
3. **Trace the primary journey** by reading the code and, where possible, running the app or component tests. Record each step as "action, expected, observed".
4. **Attack submit paths.** Double-click and Enter-then-click: is the control disabled or the request deduplicated while in flight? What does the user see on failure: is entered data kept, is retry possible, is the error specific and actionable? For optimistic updates, find the rollback path and what the user is told when it fires.
5. **Check validation.** Messages appear next to the field, say how to fix it, and appear at a sensible time (not on first keystroke). Server-side rejection is shown too, since client validation is a convenience, not a guard. Mapping of server field errors to fields exists.
6. **Stress the content.** Try a 200-character name, a long unbroken string, an empty string, 0 and 10,000 items, right-to-left text, 40% longer translations, emoji, non-Latin scripts, and dates/numbers in another locale. Check truncation, wrapping, pagination or virtualisation.
7. **Check responsive and input modes.** Narrow (about 320 px), tablet, wide; touch target size; hover-only affordances with no touch equivalent; zoom to 200%; slow network and offline behaviour if the screen is data-driven.
8. **Check navigation and persistence.** Back button, refresh mid-flow, deep link, unsaved-changes warning, and whether state survives or is reset on purpose.
9. **Run what exists.** Component tests, end-to-end tests, a lint/type check, or a manual walkthrough. Quote counts and failing names. Visual similarity to a design is not a test of behaviour.
10. **Report** with the [review template](references/output-template.md): state matrix, findings by severity, checks run.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "It matches the mockup." | Mockups show one state. Loading, empty, error and long-content states are where UIs break. |
| "The API is fast, no need for a loading state." | Networks are not. Slow, failed and offline states need a design, not hope. |
| "Disable the button, duplicate submit solved." | Only while in flight, re-enabled on failure, and Enter/other triggers also guarded. Check the server dedupes too. |
| "Client-side validation covers it." | Anyone can bypass it. The server must reject, and the UI must display that rejection. |
| "Empty state is an edge case." | It is every new user's first screen. |
| "It works on my screen size." | Check 320 px and 200% zoom before saying responsive. |
| "I clicked through it once, so it works." | One happy-path click is not a review. Say what you ran, in which states. |
| "Spinner while loading is enough." | Add the failure path: timeout, error message, retry, and what happens to a spinner that never resolves. |

## Output

A state matrix, findings with reproduction steps, and a log of checks run. Use [references/output-template.md](references/output-template.md); see [references/examples.md](references/examples.md) for a good and a bad review.

## Limits

- Reading code cannot show rendering, animation, or real-device behaviour. If you did not run the UI, label visual and interaction claims `UNVERIFIED`.
- No browser, device lab or test runner available: `BLOCKED`. A check you skipped: `NOT RUN`. Never write "tested" for something only read.
- Passing a screenshot comparison proves pixels, not behaviour. Usability judgements without users are opinions; mark them as such.

## Related skills

- `accessibility-review`
- `api-contract-review`
- `test-driven-change`
- `verification-before-completion`
- `performance-budget-review`
