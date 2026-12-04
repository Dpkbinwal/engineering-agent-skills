---
name: verification-before-completion
description: "Use immediately before claiming code, tests, fixes, documentation, or a release task is complete; require fresh evidence for every completion claim."
license: MIT
---

# Verification Before Completion

## Purpose

Replace confidence and memory with observed verification results.

## When to use

Use immediately before claiming code, tests, fixes, documentation, or a release task is complete; require fresh evidence for every completion claim.

## Workflow

1. Translate the requested outcome into explicit claims that need proof.
2. Select the smallest set of commands or checks that directly verifies those claims.
3. Run the checks in the current working tree after the latest relevant change.
4. Inspect exit codes and relevant output; distinguish skipped, blocked, flaky, and passed checks.
5. Report exactly what passed, failed, was not run, or could not be verified.
6. Re-check the diff and generated artifacts for unintended changes before finalizing.

## Expected output

A verification ledger mapping each claim to command/evidence and status, plus remaining gaps.

## Guardrails

- Never say tests pass if they were not run or their result is unknown.
- Do not infer a full-suite pass from a focused test.
- Do not hide flaky, blocked, or skipped checks.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `test-driven-change`
- `code-review`
- `release-readiness`
- `minimal-diff-implementation`
