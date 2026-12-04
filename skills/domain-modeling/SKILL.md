---
name: domain-modeling
description: "Use when a feature involves business concepts, lifecycle states, workflows, entities, permissions, or rules spread across code and documentation."
license: MIT
---

# Domain Modeling

## Purpose

Create a shared, precise model of domain concepts and invariants before implementation.

## When to use

Use when a feature involves business concepts, lifecycle states, workflows, entities, permissions, or rules spread across code and documentation.

## Workflow

1. Extract domain terms from the request, UI labels, API contracts, schema, tests, and existing docs.
2. Identify entities, value objects, relationships, actors, lifecycle states, and allowed transitions.
3. Write invariants as statements that must always hold; identify where each is currently enforced.
4. Distinguish business concepts from implementation details and persistence representations.
5. Find conflicting terminology or duplicated rules across services and record the source of truth where known.
6. Validate the model with the user when it changes product semantics; otherwise present it as an evidence-backed draft.

## Expected output

Domain glossary, entity/relationship sketch, state-transition table, invariants, source-of-truth map, and open questions.

## Guardrails

- Do not infer a business rule from a field name alone.
- Do not silently redefine existing states or meanings.
- Do not introduce a new domain abstraction unless it clarifies real behavior.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `requirements-grill`
- `architecture-decision-record`
- `api-contract-review`
- `change-impact-analysis`
