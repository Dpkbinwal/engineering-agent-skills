---
name: implementation-planning
description: "Use after requirements and design are sufficiently clear to create a sequenced, reviewable implementation plan with file-level tasks and verification criteria."
license: MIT
---

# Implementation Planning

## Purpose

Turn decisions into small tasks that a capable engineer or coding agent can execute without guessing.

## When to use

Use after requirements and design are sufficiently clear to create a sequenced, reviewable implementation plan with file-level tasks and verification criteria.

## Workflow

1. Confirm the accepted requirements, scope, constraints, and impact analysis.
2. Break work into small vertical slices with explicit dependencies and safe checkpoints.
3. For each task, identify likely files or symbols only when repository evidence supports them.
4. Specify behavior, interfaces, data changes, tests, documentation, and observable completion criteria.
5. Include migration/rollout/rollback steps when data or distributed systems are affected.
6. Order tests and implementation so the feedback loop is fast; identify tasks that can safely run in parallel.
7. Review the plan for missing decisions, vague verbs, duplicated work, and tasks that are too large.

## Expected output

An ordered implementation plan with task purpose, files/surfaces, dependencies, acceptance checks, test commands to discover/confirm, and risks.

## Guardrails

- Do not invent exact file paths or commands; label uncertain targets as discovery tasks.
- Do not write implementation code while planning unless requested.
- Do not split work into meaningless microtasks.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `requirements-grill`
- `change-impact-analysis`
- `architecture-decision-record`
- `test-driven-change`
