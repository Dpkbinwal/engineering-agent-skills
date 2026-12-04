# Examples

These scenarios are deliberately different from the eval fixtures.

## Scenario: unique room bookings

A hotel app adds a `bookings` table with `room_id`, `starts_at`, `ends_at`. The handler first runs `SELECT ... WHERE room_id = ? AND overlaps(...)` and inserts if nothing is found. The model sets `status` default `"pending"` in Python.

## Bad review

> Looks good. The model has validations, types are sensible, and the handler checks for overlapping bookings before saving. Approved.

Why it fails:
- It reviewed the model, not the SQL or the table.
- The overlap check is check-then-insert: two simultaneous requests both see "free" and both insert.
- The `status` default lives only in Python, so the nightly import script (raw SQL) will insert `NULL`.
- No readers/writers were listed, no existing-data query, no verdict reasoning.

## Good review

> **Verdict: Approve with changes.**
>
> | Rule | Enforced by | Gap | Recommendation |
> |---|---|---|---|
> | No overlapping bookings per room | App check at `bookings.py:51` | Race: two requests pass the check | Postgres: exclusion constraint `EXCLUDE USING gist (room_id WITH =, tstzrange(starts_at, ends_at) WITH &&)`. MySQL: lock the room row with `SELECT ... FOR UPDATE` in the same transaction |
> | `status` always set | ORM default only | `jobs/import_bookings.sql:12` inserts without it | `status text NOT NULL DEFAULT 'pending'` in the DDL |
> | `ends_at > starts_at` | none | bad rows possible | `CHECK (ends_at > starts_at)` |
>
> **Generated SQL reviewed:** `manage.py sqlmigrate bookings 0001` printed `CREATE TABLE ... status varchar(20) NULL`; nullable, contrary to the model docs.
> **Indexes:** `room_id` FK has no index; add `(room_id, starts_at)`, which also serves the availability query.
> **Existing data:** new table, none. **Not checked:** behaviour under production concurrency (`UNVERIFIED`); a two-session test against a real Postgres would confirm the constraint (`NOT RUN`: no database available here).

Why it works: it translates the model to SQL, maps each rule to a mechanism, finds the second writer, and labels what it could not run.

## Scenario: adding NOT NULL to a populated column

Request: "make `invoices.due_date` NOT NULL." Good answer: first run `SELECT count(*) FROM invoices WHERE due_date IS NULL;`. If non-zero, decide what those rows mean (backfill from `issued_at + terms`, or keep nullable) before adding the constraint, and hand the rollout to `migration-safety-review` if the table is large.
