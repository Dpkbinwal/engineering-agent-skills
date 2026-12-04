---
name: migration-safety-review
description: "Use before writing, reviewing or running a migration on a live database: adding NOT NULL or a constraint, creating an index, renaming or dropping a column, changing a type, backfilling data, or splitting a table. Also for 'is this migration safe?', 'will this lock the table?', 'can we deploy this without downtime?' and 'how do we roll this back?'. Produces an expand/backfill/validate/contract plan with lock levels, stop conditions and rollback. Not for schema design review on an empty or throwaway database."
license: MIT
---

# Migration Safety Review

## Purpose

Prevent downtime, data loss and deploy-order failures when a schema or data change meets live traffic and large tables. Every step must be safe with old and new application versions running at once.

## When to use

- Any DDL or data migration that will run against a database serving production traffic.
- Column rename, drop, type change, new `NOT NULL`/`UNIQUE`/foreign key/`CHECK`, new index on a big table, enum change, partitioning, table split or merge.
- Backfills, bulk updates, and "can we deploy and migrate in one go?" questions.

**Not for:** design review of the schema itself (`database-change-review`) or a brand-new empty database.

## Workflow

1. **Classify each statement:** additive, constraint-tightening, rename, type change, destructive, or data backfill. List them one per row with the SQL.
2. **Size the table.** Get row count and size (`SELECT reltuples::bigint FROM pg_class WHERE relname = 'invoices';`, or `information_schema.tables` on MySQL). Record write rate and the longest transaction you expect. If unknown, write `UNVERIFIED` and what would measure it.
3. **Look up the lock and rewrite behaviour for this engine and version** (docs or a test instance, not memory). Typical hazards: Postgres `ALTER TABLE` takes `ACCESS EXCLUSIVE` and queues behind long transactions, blocking all later queries; type changes and some defaults rewrite the table; `CREATE INDEX` blocks writes unless `CONCURRENTLY`; adding a foreign key or `CHECK` scans the table unless added `NOT VALID` then `VALIDATE`. MySQL: online DDL depends on `ALGORITHM`/`LOCK` and some changes copy the table. Set `lock_timeout`/`statement_timeout` so a blocked DDL fails fast instead of stalling traffic.
4. **Split into expand / backfill / validate / contract**, each a separate deploy:
   - *Expand:* add nullable column, new table or index (concurrently/online); code writes both old and new.
   - *Backfill:* copy existing rows in small batches (primary-key ranges, 1k-10k rows, commit per batch), restartable and idempotent, with a pause between batches and a throttle tied to replica lag.
   - *Validate:* run count/diff queries proving old and new agree; then add the constraint in a non-blocking form.
   - *Contract:* switch reads to new, stop writing old, wait a release, then drop old. Drops are the only irreversible step; take a backup or keep a copy first.
5. **Build the compatibility matrix:** old code and new code against old schema and new schema. Each cell must work, because deploys and migrations never land atomically. A rename in one step fails this matrix.
6. **Define stop conditions before starting:** replica lag over N seconds, lock wait or error rate over threshold, backfill batch time doubling, disk or WAL growth. Name who watches and the exact stop action.
7. **Define rollback per step.** Which steps are reversible by running the opposite DDL, which need forward-fix, and which are one-way. State the point of no return explicitly.
8. **Write validation queries** to run before and after each step (row counts, `NULL` counts, duplicate checks, constraint validity).
9. **Report with the [plan template](references/output-template.md).** Do not run production migrations unless explicitly authorised.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "It's a small table." | Size it. Small tables on a hot path still stall on a queued exclusive lock. |
| "It ran in 2 seconds on staging." | Staging has less data and no traffic. Lock waits, not runtime, cause outages. |
| "Rename the column, deploy the code at the same time." | Old pods still run during rollout and will break. Use expand/contract. |
| "One `UPDATE` to backfill is simplest." | A single huge transaction holds locks, bloats the log and cannot be resumed. Batch it. |
| "We can roll back with the down migration." | Down migrations do not restore dropped data or undo a backfill. Say what is truly reversible. |
| "Add the index normally; we're quiet at night." | Use the online/concurrent build, and have a plan for an invalid index left by a failed build. |
| "The ORM migration tool handles it." | It emits what you asked for, often with blocking defaults. Read the SQL. |
| "We'll drop the old column in the same release." | Nothing proves nobody reads it. Contract only after usage is zero for a release cycle. |

## Output

A plan with statement classification, sizing, lock analysis, phased steps, compatibility matrix, stop conditions, rollback per step and validation queries. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- Cannot observe production size, traffic, long-running transactions or replica lag from the repository. Label such inputs `UNVERIFIED` with the query that would measure them.
- Lock behaviour varies by engine version; if not confirmed from docs or a test instance, say so. Mark a rehearsal on a production-sized copy `NOT RUN` or `BLOCKED` rather than implying it happened.
- Never claim a migration is "safe"; claim only that listed hazards were checked.

## Related skills

- `database-change-review`
- `api-contract-review`
- `release-readiness`
- `observability-readiness`
- `change-impact-analysis`
