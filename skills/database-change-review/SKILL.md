---
name: database-change-review
description: "Use when changing database schemas, ORM models, queries, transactions, constraints, indexes, or persistence behavior."
license: MIT
---

# Database Change Review

## Purpose

Review data correctness, integrity, concurrency, query shape, and operational safety together.

## When to use

Use when changing database schemas, ORM models, queries, transactions, constraints, indexes, or persistence behavior.

## Workflow

1. Identify database engine/version, schema ownership, ORM conventions, table sizes if known, and transaction boundaries.
2. Trace the application operation into generated SQL and inspect associations, eager/lazy loading, pagination, and write patterns.
3. Check constraints, nullability, uniqueness, foreign keys, tenant scoping, soft deletes, and data lifecycle.
4. Review transaction isolation, lock scope, retry behavior, deadlock potential, and idempotency.
5. Use representative data and safe EXPLAIN analysis; use EXPLAIN ANALYZE only when execution is safe and side effects are understood.
6. Check migration ordering, compatibility with old/new application versions, rollback or forward-fix strategy, and backup requirements.

## Expected output

Database review covering schema/data integrity, ORM behavior, query plan evidence, concurrency risks, migration and rollout notes.

## Guardrails

- Never run destructive SQL or production migrations without explicit authorization.
- Do not run EXPLAIN ANALYZE on mutating statements without a safe isolated strategy.
- Do not invent row counts, indexes, or performance measurements.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `query-performance-review`
- `migration-safety-review`
- `api-contract-review`
- `security-boundary-review`
