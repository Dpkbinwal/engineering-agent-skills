---
name: architecture-decision-record
description: "Use when a change introduces or alters an architectural decision, integration boundary, data ownership rule, technology choice, or non-obvious trade-off."
license: MIT
---

# Architecture Decision Record

## Purpose

Capture decisions so future agents and developers understand not only what was chosen but why.

## When to use

Use when a change introduces or alters an architectural decision, integration boundary, data ownership rule, technology choice, or non-obvious trade-off.

## Workflow

1. Confirm that the decision is material, durable, and not already documented.
2. State context and constraints, including relevant repository evidence.
3. List realistic options, including keeping the current design where appropriate.
4. Compare options against explicit criteria such as reliability, complexity, operability, cost, compatibility, and team conventions.
5. Record the chosen option, rationale, consequences, rejected alternatives, and conditions that would trigger reconsideration.
6. Use the repository's existing ADR location and numbering convention; do not create a parallel documentation system.

## Expected output

A concise ADR with status, context, decision, alternatives, consequences, and links to affected code or issues.

## Guardrails

- Do not write an ADR for trivial local implementation details.
- Do not present preference as objective fact.
- Do not overwrite historical decisions; supersede them with a new ADR.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `requirements-grill`
- `domain-modeling`
- `change-impact-analysis`
- `implementation-planning`
