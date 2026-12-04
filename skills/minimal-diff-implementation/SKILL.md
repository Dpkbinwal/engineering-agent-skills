---
name: minimal-diff-implementation
description: "Use while implementing a scoped change to keep the patch focused, consistent with local patterns, and free of unrelated cleanup or speculative abstractions."
license: MIT
---

# Minimal Diff Implementation

## Purpose

Optimize for the smallest complete, understandable, reversible change.

## When to use

Use while implementing a scoped change to keep the patch focused, consistent with local patterns, and free of unrelated cleanup or speculative abstractions.

## Workflow

1. Inspect the exact code path and nearby conventions before editing.
2. Implement only the accepted behavior and necessary supporting changes.
3. Prefer existing abstractions when they fit; introduce new abstractions only when they remove real duplication or clarify a boundary.
4. Preserve public behavior unless the requirement explicitly changes it.
5. Keep formatting, renames, dependency upgrades, and unrelated refactors out of the patch.
6. Review the diff after each meaningful slice and remove accidental changes.

## Expected output

A focused patch and a concise explanation of changed behavior, intentionally untouched areas, and verification performed.

## Guardrails

- Do not optimize for fewest lines at the expense of clarity or correctness.
- Do not hide necessary compatibility changes to keep the diff small.
- Do not make broad cleanup part of a feature patch.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `implementation-planning`
- `test-driven-change`
- `code-review`
- `verification-before-completion`
