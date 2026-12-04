---
name: database-change-review
description: "Use when adding or changing a table, column, constraint, index, default, enum, ORM model, transaction boundary or any code that writes to a database, and when asked 'is this schema change OK?', 'review my model/migration', 'should this be NOT NULL?' or 'is this safe under concurrent requests?'. Checks the stored shape, the generated SQL, existing rows and concurrency before sign-off. Not for tuning one slow query or planning a large production rollout; use the performance and migration skills."
license: MIT
---

# Database Change Review

## Purpose

Check that a schema or persistence change keeps data correct for existing rows, concurrent writers and every code path that reads or writes the table. Decide on evidence from the schema, the SQL the ORM actually emits and the data, not from the model class alone.

## When to use

- A new or altered table, column, type, default, nullability, unique/foreign-key/check constraint, enum or index.
- New or changed code that writes: inserts, upserts, read-modify-write, multi-statement flows, retries, queue consumers.
- An ORM model change, or a request like "review my model", "can this column be NOT NULL?", "is this race-safe?".

**Not for:** diagnosing one slow query (`query-performance-review`) or sequencing a risky production rollout (`migration-safety-review`).

## Workflow

1. **State the change in storage terms.** Write the DDL or the diff of the schema: table, column, type, nullability, default, constraints. If only an ORM model exists, run the project's schema-generation or `--sql`/dry-run command and quote the SQL it prints. Never review a model you have not seen translated.
2. **Find every reader and writer.** Search the table and column names (all casings, raw SQL, ORM calls, jobs, exports, BI views, triggers). List each as file:line.
3. **Test the invariants the data must hold.** For each rule ("a booking has a room", "an invoice number is unique per tenant"), write which mechanism enforces it: `NOT NULL`, `UNIQUE`, `CHECK`, foreign key, or only application code. Application-only rules fail under concurrency and with second writers; recommend a constraint where the database can hold the rule.
4. **Check existing rows against the new rules.** Write the query that would find violators, e.g. `SELECT count(*) FROM bookings WHERE room_id IS NULL;`, and run it where possible. Adding `NOT NULL`, `UNIQUE`, a foreign key or a narrower type to a populated table fails or blocks without this check.
5. **Check nullability and defaults.** For each new column answer: what do old rows contain, what does `NULL` mean versus empty/zero, and is the default stored (DB-side) or applied only by the ORM? ORM-side defaults are invisible to other writers and raw SQL.
6. **Check types and precision.** Money as exact decimal not float; timestamps with or without zone stated; string length and collation; enum changes (in Postgres `ALTER TYPE ... ADD VALUE` limits; in MySQL enum reorder rewrites).
7. **Review transactions and concurrency.** For each write path name the transaction boundary, isolation level, and the race: two requests reading then writing (lost update), check-then-insert without a unique key, a retry that re-applies a side effect. Prefer a constraint plus a conflict handler (`INSERT ... ON CONFLICT` / `ON DUPLICATE KEY`) or row locks (`SELECT ... FOR UPDATE`) over application checks.
8. **Check indexes and deletes.** Does each new foreign key have an index on the referencing column? Does each query filter that the change introduces have a supporting index (see `query-performance-review`)? What happens on delete: cascade, restrict, soft delete?
9. **Inspect ORM-generated behaviour.** Look for lazy loads in loops, implicit flush ordering, `save()` that rewrites every column, bulk updates that skip hooks and validations, and migrations auto-generated with drops.
10. **Report with the [review template](references/output-template.md).** Mark what you ran and what you only read.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "The model validates it, so the DB doesn't need a constraint." | Validation runs only in that code path. Scripts, jobs and concurrent requests bypass it. |
| "I'll make it NOT NULL with a default; simple." | On a big table that can rewrite or lock it, and the default may hide missing data. Check existing rows and the engine's behaviour. |
| "The ORM generated the migration, so it's fine." | Auto-generated migrations drop and recreate on renames and ignore data. Read the SQL. |
| "We check for duplicates before inserting." | Check-then-insert races. Only a unique constraint closes it. |
| "Transactions make it atomic, so it's safe." | Atomic is not isolated. Read-modify-write inside a default-isolation transaction can still lose updates. |
| "Tests pass on SQLite, so the SQL is fine." | Types, locking, `ALTER` and constraint semantics differ per engine. Say which engine you checked. |
| "No one else writes this table." | Search first. Jobs, admin scripts and imports usually do. |
| "Float is fine for prices here." | Rounding drift compounds. Use exact decimal or integer minor units. |

## Output

A review with the storage change, readers and writers, invariants-to-mechanism table, existing-data check, concurrency findings and verdict. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- Cannot see production data volume, live locks or replica lag. Label size-dependent claims `UNVERIFIED` and name the query that would settle them.
- Cannot run against a real database without access: mark checks `BLOCKED` (no access) or `NOT RUN` (chose not to) rather than implying they passed.
- Dynamic SQL and reflection hide readers; say when the codebase uses them.

## Related skills

- `migration-safety-review`
- `query-performance-review`
- `api-contract-review`
- `change-impact-analysis`
- `domain-modeling`
