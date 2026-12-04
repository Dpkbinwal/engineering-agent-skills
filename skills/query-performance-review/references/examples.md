# Examples

These scenarios are deliberately different from the eval fixtures.

## Scenario: slow "appointments for today" screen

A clinic app's schedule page takes 6 seconds. The query is:

```sql
SELECT * FROM appointments WHERE date(starts_at) = '2026-03-14' AND clinic_id = 7 ORDER BY starts_at;
```

The table has 18M rows; there is an index on `starts_at`.

## Bad review

> The table is large and `starts_at` is filtered, so add an index on `starts_at` and `clinic_id`. Should make it much faster.

Why it fails:
- No plan, no row counts, no measurement. An index on `starts_at` already exists, so the advice shows the query was not looked at.
- It misses that `date(starts_at)` wraps the column in a function, so the existing index cannot be used.
- It promises a speed-up as fact and does not mention the write cost of a new index.

## Good review

> **Verdict: Root cause found.** The predicate defeats the index.
>
> **Plan** (`EXPLAIN (ANALYZE, BUFFERS)` on a replica with production-sized data):
> ```text
> Seq Scan on appointments  (cost=0.00..512340 rows=90000) (actual rows=61 loops=1)
>   Filter: ((clinic_id = 7) AND (date(starts_at) = '2026-03-14'))
>   Rows Removed by Filter: 17999939
> Execution Time: 5873 ms
> ```
> Reading: 18M rows scanned to return 61; the function on `starts_at` prevents index use.
>
> | # | Change | Effect | Cost |
> |---|---|---|---|
> | 1 | `WHERE starts_at >= '2026-03-14' AND starts_at < '2026-03-15'` | allows existing index | none |
> | 2 | then composite index `(clinic_id, starts_at)` | serves the clinic filter and the sort | extra write per insert; build with the online variant |
>
> **Measured:** after fix 1 only: 5873 ms -> 940 ms (warm cache, 3 runs). After fix 2: 11 ms. Fix 1 should ship first; fix 2 needs the rollout check in `migration-safety-review`.
> **Not checked:** insert latency impact of the new index (`NOT RUN`; replica is read-only).

Why it works: plan quoted, cause named, ordered options with costs, before/after with conditions, unrun step labelled.

## Scenario: N+1 hidden in an ORM

A "list invoices" endpoint shows 200 invoices and each row prints the customer name. Logging shows 201 statements per request. Good answer: show the log count, change to one join or a batched load, and report the count after (2 statements) and latency before/after. Do not add an index for this; the plan of each individual query was already fine.
