---
name: migration-safety-review
description: "Use before applying a database or infrastructure migration that must coexist with running application versions or large production datasets."
license: MIT
---

# Migration Safety Review

## Purpose

Prevent downtime, data loss, long locks, and deployment-order failures during migrations.

## When to use

Use before applying a database or infrastructure migration that must coexist with running application versions or large production datasets.

## Workflow

1. Classify the migration as additive, backfill, constraint-tightening, rename, destructive, or infrastructure-level.
2. Estimate table size, lock behavior, runtime, write amplification, and operational constraints using evidence or mark unknowns.
3. Prefer expand-migrate-contract: add compatible structures, deploy dual-compatible code, backfill safely, switch reads/writes, then remove old structures later.
4. Make backfills restartable, chunked, observable, rate-limited, and idempotent where appropriate.
5. Define preconditions, validation queries, stop conditions, rollback or forward-fix strategy, and ownership.
6. Check compatibility across old and new application versions and deployment order.

## Expected output

Migration plan, compatibility matrix, operational risks, validation queries, stop/rollback criteria, and rollout sequence.

## Guardrails

- Do not execute production migrations unless explicitly authorized.
- Do not assume rollback is possible after destructive data changes.
- Do not run large backfills without a load and recovery plan.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `database-change-review`
- `api-contract-review`
- `release-readiness`
- `observability-readiness`
