---
name: query-performance-review
description: "Use when a query, endpoint, report, page or job is slow or timing out, before adding or dropping an index, and when asked 'why is this query slow?', 'should I add an index?', 'is this N+1?', 'will this scale?' or 'optimize this SQL/ORM call'. Requires the real query, its plan (EXPLAIN / EXPLAIN ANALYZE), workload and cardinality, and a before/after measurement before any recommendation. Not for application CPU, memory or front-end slowness with no database involved."
license: MIT
---

# Query Performance Review

## Purpose

Find why a database access path is slow and recommend a fix backed by its execution plan and a measurement, not by index folklore. Every recommendation names its cost to writes and its expected before/after.

## When to use

- A slow query, endpoint, dashboard, export or background job that touches a database.
- A proposed index, denormalisation, cache or rewrite meant to speed something up.
- Code that loops over records and issues a query per record, or an ORM call whose SQL you have not seen.

**Not for:** slowness with no database in the path (use `systematic-debugging` or `performance-budget-review`).

## Workflow

1. **Capture the exact SQL.** For ORM code, enable query logging or print the statement and the bound parameters; record it with its call site (file:line). Do not reason about SQL you have not seen.
2. **Capture the workload.** Ask or measure: calls per minute, rows in each table, rows returned, data distribution (`SELECT count(*), count(DISTINCT status) FROM invoices;`), and the latency target. A query that is fine at 10k rows can fail at 10M; an index on a column with two values rarely helps.
3. **Get the plan.** Run `EXPLAIN (ANALYZE, BUFFERS)` on Postgres, `EXPLAIN ANALYZE` on MySQL 8+ or the engine's equivalent. Use a representative copy or production read replica, with realistic data and parameters. `EXPLAIN` alone shows estimates; note it as estimate-only. Quote the plan lines that matter: scan type, estimated vs actual rows, sort/hash spills, loops.
4. **Read the plan for the real cost.** Look for: sequential scans on large tables where a selective filter exists; estimate vs actual row mismatch (stale statistics, run `ANALYZE`); nested loops with high loop counts; sorts on disk; functions or casts on indexed columns (`WHERE date(created_at) = ...`, `lower(email)`), leading wildcards (`LIKE '%x'`), implicit type conversion; `OFFSET` deep pagination.
5. **Check for N+1 and chatty access.** Count statements per request in the log. One query per row in a loop is N+1; fix with a join, a batched `WHERE id IN (...)`, or the ORM's eager-load option, and verify the new statement count.
6. **Propose the smallest fix and state the trade-off.** Options in order: rewrite the query or its predicates; fetch fewer columns/rows; composite index with column order matching equality filters first, then range, then sort; partial or covering index; keyset pagination; precomputed summary. For each index state: write amplification, storage, lock/build impact (see `migration-safety-review`), and which existing queries it also helps or slows.
7. **Measure before and after.** Re-run the plan and timing with the same data and parameters; report both numbers. Run a few times and say if cache was warm. If you cannot run it, say so; do not quote an expected speed-up as a result.
8. **Report with the [review template](references/output-template.md).**

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "Just add an index on the filtered column." | Without the plan you do not know the planner will use it, nor what it costs on writes. Get the plan. |
| "I can tell from the code it's a full scan." | Planners decide with statistics. Read the actual plan. |
| "`EXPLAIN` is enough." | It shows estimates. `ANALYZE` shows actual rows and time; estimate gaps are often the real bug. |
| "It's fast on my laptop with 100 rows." | Plans change with data size and distribution. Use representative data or say UNVERIFIED. |
| "More indexes can't hurt." | Each one slows every insert/update and bloats storage; unused ones are pure cost. |
| "Add a cache and move on." | A cache hides a bad query, adds invalidation bugs and still needs the cold path to work. |
| "It's an ORM, I can't see the SQL." | You can: query logs, debug toolbar, `toSql`/`.query`. Look. |
| "Rows are few today, it won't matter." | State the growth assumption and the row count where it starts to matter. |

## Output

A review with the SQL and call site, workload facts, plan excerpt and reading, ranked fixes with trade-offs, and before/after numbers. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- Plans depend on data, statistics, engine version and parameters. A plan from a small or empty database proves little; label it `UNVERIFIED` for production.
- Without database access, mark plan and timing steps `BLOCKED`; if you chose not to run them, `NOT RUN`. Give the exact command the owner should run.
- Cannot see lock contention, replication lag or I/O saturation from a single statement.

## Related skills

- `database-change-review`
- `migration-safety-review`
- `performance-budget-review`
- `observability-readiness`
- `systematic-debugging`
