---
name: api-contract-review
description: "Use when creating or modifying an HTTP, RPC, webhook, message, or event contract to protect consumers and make behavior explicit."
license: MIT
---

# Api Contract Review

## Purpose

Validate contracts across producers and consumers, including compatibility and failure semantics.

## When to use

Use when creating or modifying an HTTP, RPC, webhook, message, or event contract to protect consumers and make behavior explicit.

## Workflow

1. Locate the source-of-truth schema or contract and all known producers and consumers.
2. Check request/response fields, types, nullability, defaults, enums, validation, status/error semantics, pagination, and versioning.
3. Check authorization and data exposure for each relevant role or tenant.
4. Assess backward and forward compatibility for old clients, deployed services, queued messages, and persisted events.
5. Verify generated clients, mocks, documentation, and contract tests are updated where applicable.
6. Document rollout sequencing and deprecation behavior for breaking changes.

## Expected output

Contract diff, consumer impact list, compatibility verdict, required updates, and contract-test evidence.

## Guardrails

- Do not assume optional and nullable mean the same thing.
- Do not remove or repurpose fields without proving consumer safety.
- Do not infer undocumented behavior from a single example.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `domain-modeling`
- `change-impact-analysis`
- `database-change-review`
- `migration-safety-review`
