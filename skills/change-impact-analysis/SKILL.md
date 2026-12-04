---
name: change-impact-analysis
description: "Use before implementing a non-trivial change to identify affected modules, consumers, APIs, events, data stores, permissions, tests, and operational dependencies."
license: MIT
---

# Change Impact Analysis

## Purpose

Predict the blast radius using repository evidence rather than intuition.

## When to use

Use before implementing a non-trivial change to identify affected modules, consumers, APIs, events, data stores, permissions, tests, and operational dependencies.

## Workflow

1. Identify the change surface: files, symbols, schemas, endpoints, events, feature flags, and configuration.
2. Search references and trace callers, consumers, imports, generated clients, background jobs, and external integrations.
3. Map affected services and direction of dependency; distinguish confirmed edges from possible edges.
4. Check API and event compatibility, database ownership, authorization boundaries, and rollout ordering.
5. Identify tests that cover the affected behavior and gaps that need new tests.
6. Rank impact by likelihood and consequence; include evidence paths and confidence.

## Expected output

Impact map listing affected components, contracts, data, permissions, tests, deployment dependencies, risks, and confidence.

## Guardrails

- Do not claim a complete dependency graph from text search alone.
- Do not treat a name match as a runtime dependency without validation.
- Do not edit code during impact analysis.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `codebase-onboarding`
- `domain-modeling`
- `api-contract-review`
- `database-change-review`
- `implementation-planning`
