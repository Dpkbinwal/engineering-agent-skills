---
name: systematic-debugging
description: "Use when diagnosing a bug, failing test, unexpected runtime behavior, or production defect before changing code."
license: MIT
---

# Systematic Debugging

## Purpose

Find and prove the root cause instead of patching symptoms.

## When to use

Use when diagnosing a bug, failing test, unexpected runtime behavior, or production defect before changing code.

## Workflow

1. Reproduce the failure and capture exact inputs, environment, logs, stack trace, and observed versus expected behavior.
2. Form a small set of competing hypotheses and identify evidence that would distinguish them.
3. Trace data and control flow backward from the failure to the earliest incorrect state or assumption.
4. Use targeted experiments, instrumentation, or test reduction; change one variable at a time.
5. Confirm the root cause with a failing regression test or repeatable experiment.
6. Apply the smallest corrective change, then verify the original failure and adjacent failure modes.

## Expected output

Reproduction steps, root cause with evidence, rejected hypotheses, corrective change, regression coverage, and remaining uncertainty.

## Guardrails

- Do not make speculative fixes before establishing a cause.
- Do not confuse correlation with causation.
- Do not discard useful logs or change multiple variables in one experiment.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `codebase-onboarding`
- `test-driven-change`
- `regression-test-capture`
- `verification-before-completion`
