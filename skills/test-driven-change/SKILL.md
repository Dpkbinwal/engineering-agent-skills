---
name: test-driven-change
description: "Use when changing observable behavior or fixing a defect to drive implementation from a failing, meaningful test and preserve the intended contract."
license: MIT
---

# Test Driven Change

## Purpose

Make tests specify behavior and provide fast feedback throughout implementation.

## When to use

Use when changing observable behavior or fixing a defect to drive implementation from a failing, meaningful test and preserve the intended contract.

## Workflow

1. Identify the behavior contract and the narrowest reliable test seam.
2. Inspect existing test conventions and run the relevant baseline.
3. Write a test that fails for the reported or missing behavior; confirm it fails for the intended reason.
4. Implement the smallest change that makes the test pass.
5. Run the focused test, then relevant neighboring tests and broader checks as risk warrants.
6. Refactor only while tests remain green; add boundary, error, permission, and concurrency cases where relevant.

## Expected output

A test-first change with failing-before/passing-after evidence and a list of additional coverage or known gaps.

## Guardrails

- Do not write a test that merely repeats implementation details.
- Do not claim TDD if no failing test was observed.
- Do not weaken assertions or skip tests just to obtain a green run.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `implementation-planning`
- `minimal-diff-implementation`
- `systematic-debugging`
- `verification-before-completion`
