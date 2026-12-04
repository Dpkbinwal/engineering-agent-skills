---
name: requirements-grill
description: "Use before implementing a feature or changing behavior when requirements, acceptance criteria, user roles, edge cases, or business rules are incomplete or ambiguous."
license: MIT
---

# Requirements Grill

## Purpose

Expose ambiguity early through concise, prioritized questions and turn answers into testable requirements.

## When to use

Use before implementing a feature or changing behavior when requirements, acceptance criteria, user roles, edge cases, or business rules are incomplete or ambiguous.

## Workflow

1. Read the request and inspect relevant existing documentation or code before asking questions.
2. Separate known facts, assumptions, constraints, and unknowns. Cite repository evidence for facts.
3. Ask one high-value question at a time. Prioritize user outcome, actors/permissions, state transitions, validation, failure behavior, and compatibility.
4. Do not ask questions whose answers can be established safely from the repository.
5. Offer concrete alternatives when a decision is needed, explaining trade-offs without choosing silently.
6. Stop grilling when remaining uncertainty is low enough to create testable acceptance criteria; record unresolved decisions explicitly.

## Expected output

Problem statement, actors, scope/non-goals, acceptance criteria, edge cases, assumptions, open questions, and measurable success conditions.

## Guardrails

- Never fabricate business rules.
- Do not overwhelm the user with a questionnaire when one question will unblock progress.
- Do not convert assumptions into requirements without confirmation.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `domain-modeling`
- `architecture-decision-record`
- `change-impact-analysis`
- `implementation-planning`
