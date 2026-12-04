# Examples

These scenarios are deliberately different from the eval fixtures.

## 1. "Where should we store user-uploaded photos?"

**Bad ADR:**

> **Decision:** Use object storage. It is the industry standard and scales infinitely.
> **Status:** Accepted.

One option, no context, no cost, no owner, no way to know when it stops being right. "Accepted" was written by the agent, not the decider.

**Good ADR (abridged):**

> # ADR-0012: Store photo uploads in object storage, not the database
> - **Status:** Proposed. **Owner:** Platform lead. **Date:** 2026-03-04
>
> **Context:** About 40 GB of photos in a `photos.data` bytea column (`db/schema.sql:210`, measured with `pg_total_relation_size`, 2026-03-01). Nightly backups take 55 min and growing (backup log). Team of four; one managed Postgres.
>
> **Drivers:** (1) backup and restore time, (2) no new on-call surface, (3) cost, (4) reversibility.
>
> **Options:**
> - **A. Keep in Postgres.** Simple, transactional with metadata. Backup time and replica lag grow with every upload; DB tier upgrade needed within about 6 months (ESTIMATE).
> - **B. Managed object storage, DB keeps URLs.** Backups shrink to metadata; pay per GB (about $1/month at current size, ESTIMATE from provider price page). New failure mode: orphaned objects if upload and row insert diverge; needs a cleanup job and a bucket access policy.
> - **C. Self-hosted file server.** Cheapest per GB, but we would own patching, disk failures and backups. Rejected on driver 2.
>
> **Decision:** B, uploading first and inserting the row after success; orphan sweep weekly.
>
> **Consequences:** Easier: DB backups, CDN delivery. Harder: local dev needs an emulator; deletes are two-step. Follow-up: migration script, orphan sweep, bucket alert.
>
> **Revisit when:** monthly storage cost exceeds the cost of option C plus one day of engineering per month, or a data-residency rule restricts the provider.

## 2. Superseding instead of editing

ADR-0007 chose polling for device-status sync with an hourly check; device count grew 20x. Do not rewrite 0007. Write ADR-0019 "Replace polling with webhooks", set 0007 to "Superseded by ADR-0019", and link both ways.

## 3. Not an ADR

"Rename `utils.py` to `helpers.py`" or "use a `for` loop here". Local, reversible in one commit. Skip.
