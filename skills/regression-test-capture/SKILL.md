---
name: regression-test-capture
description: "Use after reproducing and fixing a defect to capture the failure as a durable regression test at the correct test boundary."
license: MIT
---

# Regression Test Capture

## Purpose

Ensure a known bug cannot silently return and that the test verifies user-visible behavior.

## When to use

Use after reproducing and fixing a defect to capture the failure as a durable regression test at the correct test boundary.

## Workflow

1. Read the reproduction steps and root-cause evidence.
2. Choose the narrowest test layer that would have caught the defect without mocking away the failure mechanism.
3. Write a test that fails against the pre-fix behavior when feasible and passes with the fix.
4. Include relevant boundary, permission, retry, concurrency, or data-shape variants.
5. Ensure the test is deterministic and does not depend on production data or external services unnecessarily.
6. Run the test repeatedly or under the project's flake-detection approach; document any limitations.

## Expected output

Regression test, test-layer rationale, red/green evidence where available, and related test-suite coverage.

## Guardrails

- Do not create brittle tests tied to private implementation details.
- Do not mark a bug permanently fixed without a repeatable test or an explained exception.
- Do not weaken an existing test to accommodate the fix.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `systematic-debugging`
- `test-driven-change`
- `incident-to-regression`
- `verification-before-completion`
