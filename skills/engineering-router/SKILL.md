---
name: engineering-router
description: "Use when starting a software-engineering task and you need to select a disciplined workflow, identify relevant specialist skills, and avoid running unrelated checks."
license: MIT
---

# Engineering Router

## Purpose

Route work through the smallest useful set of engineering skills; do not turn every task into a heavyweight process.

## When to use

Use when starting a software-engineering task and you need to select a disciplined workflow, identify relevant specialist skills, and avoid running unrelated checks.

## Workflow

1. Classify the request: discovery, feature, bug, refactor, review, performance, security, release, or incident.
2. Establish task size and risk. A typo does not need a design review; a schema or cross-service change usually does.
3. Inspect the repository's local instructions and available skills before selecting a workflow.
4. Choose only the skills needed. For a feature, commonly use requirements-grill (if ambiguous), codebase-onboarding (if unfamiliar), change-impact-analysis, implementation-planning, test-driven-change, code-review, and verification-before-completion.
5. State the selected workflow and why. Ask for a decision only when a genuine product or safety choice is unresolved.
6. Track completion evidence and unresolved risks; do not claim checks that were not run.

## Expected output

A short workflow selection: task classification, selected skills, expected evidence, and any human decisions required.

## Guardrails

- Do not invoke every skill by default.
- Do not invent project-specific commands, tools, or conventions; inspect the repository.
- Do not treat a plan as implementation or a successful command as proof of unrelated behavior.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `requirements-grill`
- `codebase-onboarding`
- `change-impact-analysis`
- `implementation-planning`
- `verification-before-completion`
