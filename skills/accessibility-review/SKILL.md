---
name: accessibility-review
description: "Use when building or changing user interfaces, forms, navigation, dialogs, tables, media, or interactive components that people must operate accessibly."
license: MIT
---

# Accessibility Review

## Purpose

Catch accessibility barriers through semantic review and practical keyboard and assistive-technology checks.

## When to use

Use when building or changing user interfaces, forms, navigation, dialogs, tables, media, or interactive components that people must operate accessibly.

## Workflow

1. Inspect semantic HTML, accessible names, labels, headings, landmarks, and control roles.
2. Test keyboard-only operation, logical focus order, visible focus, focus trapping, and focus restoration.
3. Check form instructions, error identification, status announcements, and validation messaging.
4. Review contrast, zoom/reflow, motion preferences, target size, and non-color cues.
5. Use automated accessibility tools as supporting evidence, not as a substitute for manual checks.
6. Map findings to WCAG success criteria only when the evidence supports the mapping.

## Expected output

Prioritized accessibility findings, affected user flows, applicable criteria, and manual/automated test evidence.

## Guardrails

- Do not claim WCAG conformance from an automated scan alone.
- Do not add ARIA where native semantic HTML is sufficient.
- Do not assume a component library guarantees accessible usage.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `ui-quality-review`
- `verification-before-completion`
- `code-review`
