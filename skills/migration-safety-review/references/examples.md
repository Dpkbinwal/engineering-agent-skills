# Examples

These scenarios are deliberately different from the eval fixtures.

## Scenario: making `subscriptions.plan_id` required

A SaaS billing database has 60M rows in `subscriptions`; `plan_id` is nullable and about 3% of rows are `NULL`. The proposed migration is one file:

```sql
UPDATE subscriptions SET plan_id = 1 WHERE plan_id IS NULL;
ALTER TABLE subscriptions ALTER COLUMN plan_id SET NOT NULL;
```

## Bad review

> Straightforward. Run the update, then add NOT NULL. Down migration drops the constraint. Safe to deploy with the release.

Why it fails:
- Defaults 1.8M unknown rows to plan 1 without asking what `NULL` meant (trials? legacy accounts?).
- One huge `UPDATE`, one transaction: long locks, log growth, no restart.
- `SET NOT NULL` scans the table under an exclusive lock; if it queues behind a long query, every request to the table waits behind it.
- No size check, no stop conditions, rollback claim ignores the data change.

## Good review

> **Verdict: Needs changes.** Phase it; do not ship as one file.
>
> | Phase | Steps | Done when |
> |---|---|---|
> | Expand | Code starts always writing `plan_id`. Set `lock_timeout = '3s'`. | `SELECT count(*) FROM subscriptions WHERE plan_id IS NULL AND created_at > <deploy time>` = 0 |
> | Backfill | After product confirms the mapping for legacy rows, update by id range, 5,000 rows per batch, commit each, sleep 100 ms, pause if replica lag > 5 s. Restart key = last id. | `NULL` count = 0 |
> | Validate | `ALTER TABLE subscriptions ADD CONSTRAINT plan_nn CHECK (plan_id IS NOT NULL) NOT VALID;` then `VALIDATE CONSTRAINT plan_nn;` (scans without blocking writes). | Validation succeeds |
> | Contract | Postgres 12+: `SET NOT NULL` is then fast because the valid check constraint proves it; drop the redundant check. | no errors |
>
> **Compatibility:** old code inserting `NULL` is the only breaker; it is gone after the Expand deploy, so deploy order is code first, constraint last.
> **Stop conditions:** replica lag > 5 s, batch time doubles, lock wait errors > 0; the on-call DBA halts the backfill job.
> **Rollback:** backfill is forward-fix only (original `NULL`s are not recoverable, so snapshot `id` list into `subscriptions_null_backup` first); constraint steps reverse with `DROP CONSTRAINT`.
> **Evidence:** lock behaviour confirmed in the engine docs; timings `NOT RUN` (no production-sized copy available); write rate `UNVERIFIED`.

Why it works: it asks the semantic question, batches and bounds the work, orders code and schema, names the one-way step and labels unrun checks.

## Scenario: renaming a column

"Rename `guests` to `party_size`." Bad: `ALTER ... RENAME COLUMN` in the same release as the code change; pods mid-rollout fail. Good: add `party_size`, dual-write, backfill, switch reads, wait one release with zero reads of `guests`, then drop it.
