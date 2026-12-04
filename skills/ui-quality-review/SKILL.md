---
name: ui-quality-review
description: "Use when implementing or reviewing UI changes to assess interaction correctness, state handling, responsive behavior, loading/error/empty states, and consistency with the existing design system."
license: MIT
---

# Ui Quality Review

## Purpose

Review the interface as a complete user workflow, not just a screenshot or happy path.

## When to use

Use when implementing or reviewing UI changes to assess interaction correctness, state handling, responsive behavior, loading/error/empty states, and consistency with the existing design system.

## Workflow

1. Inspect existing components, design tokens, routing, state management, and interaction conventions.
2. Walk through the primary user journey and relevant alternate paths.
3. Check loading, empty, error, disabled, validation, success, and retry states.
4. Check responsive layouts, keyboard interaction, focus behavior, and prevention of duplicate submissions.
5. Verify form constraints and server-side validation remain authoritative.
6. Run available component, browser, or end-to-end tests and report what was actually exercised.

## Expected output

UI workflow review, state matrix, usability and consistency findings, responsive/interaction checks, and test evidence.

## Guardrails

- Do not redesign unrelated screens.
- Do not treat visual similarity as proof of functional correctness.
- Do not assume client-side validation provides security.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `accessibility-review`
- `api-contract-review`
- `test-driven-change`
- `verification-before-completion`
