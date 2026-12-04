---
name: accessibility-review
description: "Use when building or reviewing a form, dialog/modal, menu, tabs, table, custom dropdown, carousel, media player or any interactive component, or when asked 'is this accessible?', 'does it pass WCAG?', 'can I use it with a keyboard/screen reader?', 'fix the axe/Lighthouse issues'. Checks semantics, names, keyboard path, focus management, contrast, motion and announcements against WCAG 2.2, and separates what tools can prove from what needs a manual check. Not for visual polish or state coverage only (use ui-quality-review)."
license: MIT
---

# Accessibility Review

## Purpose

Find barriers that stop people using a keyboard, screen reader, zoom, switch or voice control from completing the task. Every finding names the element, the user it blocks, the WCAG 2.2 criterion, and how it was observed.

## When to use

- A UI component or page is added or changed: forms, dialogs, menus, custom controls, tables, media, drag-and-drop, toasts.
- Someone asks "is this accessible?", "are we WCAG compliant?", or hands over an automated report to fix.
- A custom widget replaces a native element (`div` as button, styled checkbox, custom select).

**Not for:** layout/state review without an access question (use `ui-quality-review`), or a legal conformance statement (needs an audit with real assistive technology).

## Workflow

1. **Pick the journey, not the page.** Name the task a user must complete (for example "place a hold on a book") and list its controls in order. Review those, plus the page chrome around them.
2. **Read the markup before any tool.** Native element first: `button`, `a href`, `input` + `label`, `select`, `dialog`, `table` with `th scope`, headings in order, landmarks (`main`, `nav`). Record each `div`/`span` with a click handler as a finding (4.1.2, 2.1.1). ARIA is allowed only where no native element fits, and must carry the full contract (role, name, state, keys).
3. **Check accessible names.** Every control has a name matching its visible label (2.5.3), icon-only buttons have text alternatives, images have `alt` or are marked decorative (1.1.1), form fields have programmatic labels, not placeholder-only (3.3.2, 1.3.1).
4. **Walk the keyboard path.** With Tab, Shift+Tab, Enter, Space, Esc and arrows, complete the journey without a mouse: reachable (2.1.1), logical order (2.4.3), visible focus that is not hidden by sticky headers (2.4.7, 2.4.11), no trap (2.1.2), no pointer-only gesture without an alternative (2.5.7).
5. **Check focus management on dynamic UI.** Opening a modal moves focus inside, contains it (Tab wraps, background inert), Esc closes, and focus returns to the trigger. After route changes, inline deletes and added content, focus lands somewhere sensible, not on a removed node or the top of the page.
6. **Check announcements.** Errors name the field and the fix and are programmatically linked (`aria-describedby`, `aria-invalid`) (3.3.1, 3.3.3). Async results, toasts and loading changes use a live region or status role (4.1.3), not focus theft. Avoid announcing on every keystroke.
7. **Check visual access.** Text contrast 4.5:1 (3:1 for large text) (1.4.3); UI component and focus indicator contrast 3:1 (1.4.11); meaning not by colour alone (1.4.1); reflow at 320 px and 200% zoom with no two-axis scroll (1.4.10, 1.4.4); targets at least 24x24 CSS px (2.5.8); `prefers-reduced-motion` respected and nothing flashes or auto-moves without a pause control (2.2.2, 2.3.1).
8. **Check forms and auth.** Don't ask for the same data twice in one flow (3.3.7); login must not rely on a cognitive test without alternatives (3.3.8); errors don't wipe input.
9. **Run automation, then discount it.** Run the project's axe/Lighthouse/pa11y or lint rule if present and quote the counts. Tools catch only a minority of issues; use the [checklist](references/manual-checks.md) for what they cannot see (name quality, focus return, reading order, announcement behaviour, meaningful alt).
10. **Report** with the [findings template](references/output-template.md), prioritised by whether the user can finish the task.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "Lighthouse says 100, so it's accessible." | Automated tools find roughly a third of issues. A perfect score says nothing about keyboard flow, focus return or name quality. |
| "I'll add `role` and `aria-label` to the div." | Use the native element; it brings focus, keys and semantics free. Wrong ARIA is worse than none. |
| "Our component library handles it." | Libraries are accessible when used correctly. Check the wiring: labels passed, focus returned, names unique. |
| "Keyboard users are rare." | Keyboard operation underlies screen readers, switches and voice control, and is a legal requirement in many places. |
| "Placeholder text is the label." | It vanishes on input, has weak contrast and isn't reliably announced. |
| "The error is red, that's clear." | Colour alone fails 1.4.1; add text and programmatic association. |
| "We'll do accessibility after launch." | Retrofits cost more and modals and forms are cheapest to build correctly now. |
| "I can say it's WCAG AA compliant." | Conformance needs full-page, assistive-technology testing. Report criteria checked, not compliance. |

## Output

Prioritised findings (blocker, serious, moderate) with element, criterion, observation method and fix, plus a ledger of checks run. See [references/output-template.md](references/output-template.md), [references/manual-checks.md](references/manual-checks.md) and [references/examples.md](references/examples.md).

## Limits

- Reading code or running a linter does not show how a screen reader announces content. Without testing in NVDA, JAWS, VoiceOver or TalkBack, announcement claims are `UNVERIFIED`; no browser or tool available is `BLOCKED`; a step you skipped is `NOT RUN`.
- Map to a WCAG criterion only when you observed the failure. Never state "conforms" or "compliant" from a partial review.
- Cognitive accessibility and real-user comprehension need user testing.

## Related skills

- `ui-quality-review`
- `verification-before-completion`
- `code-review`
- `test-driven-change`
