---
name: code-review
description: "Use to review a code change for correctness, regressions, maintainability, security, performance, and alignment with the stated requirements before approval."
license: MIT
---

# Code Review

## Purpose

Act as an independent reviewer, prioritizing actionable defects over style preferences.

## When to use

Use to review a code change for correctness, regressions, maintainability, security, performance, and alignment with the stated requirements before approval.

## Workflow

1. Read the requirements, plan, and full diff; inspect surrounding code for context.
2. Check correctness, edge cases, state transitions, error handling, authorization, concurrency, and compatibility.
3. Check tests against changed behavior and identify untested failure paths.
4. Review performance and resource use where the change affects hot paths, queries, payloads, or fan-out.
5. Report only actionable findings with severity, file/line, scenario, impact, and a concrete fix direction.
6. Separate blockers from suggestions and explicitly state review scope and limitations.

## Expected output

Findings ordered by severity, evidence-backed file/line references, test gaps, and a review verdict with scope limitations.

## Guardrails

- Do not invent findings or cite lines that do not exist.
- Do not block on personal style when project conventions are satisfied.
- Do not silently fix code during a review-only request.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `change-impact-analysis`
- `api-contract-review`
- `security-boundary-review`
- `verification-before-completion`
