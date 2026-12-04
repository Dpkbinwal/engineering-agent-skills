---
name: query-performance-review
description: "Use when investigating slow SQL or ORM queries, N+1 behavior, high database load, inefficient indexes, or data-access scalability."
license: MIT
---

# Query Performance Review

## Purpose

Diagnose query cost using execution evidence and application context before recommending changes.

## When to use

Use when investigating slow SQL or ORM queries, N+1 behavior, high database load, inefficient indexes, or data-access scalability.

## Workflow

1. Capture the exact SQL, bind parameters (redacted), call site, frequency, latency distribution, and relevant table statistics if available.
2. Determine whether the bottleneck is query planning, scans, joins, sorting, aggregation, locks, network transfer, or application-side processing.
3. Inspect EXPLAIN plans; use EXPLAIN ANALYZE only in a safe environment with representative data and known statement effects.
4. Check index selectivity, composite-index order, predicate shape, row estimates, pagination strategy, and result size.
5. Trace ORM behavior for N+1 queries, over-fetching, duplicate queries, and unnecessary transactions.
6. Recommend the smallest change and define a benchmark that compares equivalent workloads.

## Expected output

Evidence-backed diagnosis, plan interpretation, candidate fixes, trade-offs, and before/after benchmark plan.

## Guardrails

- Do not recommend indexes solely because a column appears in WHERE.
- Do not claim improvement without comparable measurements.
- Do not expose secrets or personal data in captured SQL parameters.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `database-change-review`
- `performance-budget-review`
- `code-review`
