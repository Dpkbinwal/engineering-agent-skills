# Examples

These scenarios are deliberately different from the eval fixtures.

## Scenario: releasing a library-lending app update on a Thursday afternoon

The release adds a "reservation queue" feature, with one migration that drops the old `holds` table after copying rows into `reservations`. CI is green. The product owner wants it out before the weekend.

## Bad decision

> CI is green and the feature was tested in staging. GO. We can roll back if needed.

Why it fails:
- Green CI is treated as safety; nothing about the migration is examined.
- "Roll back if needed" is impossible once `holds` is dropped.
- No stop condition, no owner, and Thursday-afternoon timing is ignored.

## Good decision

> **Verdict: CONDITIONAL GO.** Reason: the schema change is irreversible as written.
>
> | Gate | Evidence | Status |
> |---|---|---|
> | CI | run 8812, candidate commit `a41c9e`: 296 passed, 2 skipped (both tagged `flaky`, listed) | PASSED |
> | Migration | `migrations/0031.sql:12` `DROP TABLE holds` in the same release as the code switch | Blocked until split |
> | Compatibility | Mobile app v3.2 (still 40% of users) reads `/holds`; endpoint removed at `api/routes.py:88` | Breaking, UNVERIFIED client plan |
> | Alerting | reservations dashboard exists; no alert for queue-processing lag | Gap |
>
> **Conditions:** (1) split the migration: ship the copy now, drop `holds` in a later release (owner: backend lead, before deploy); (2) keep `/holds` as a read-only alias until v3.2 usage is under 5% (owner: mobile lead); (3) add an alert on reservation processing lag > 10 min (owner: on-call team, before ramp).
>
> **Rollout:** flag `reservation_queue` at 5% for 1 h, then 25%, then 100%. Stop if reservation error ratio exceeds 2% or lag exceeds 10 min. Rollback: flag off (owner: release owner, under 2 min); data is untouched because the old table stays.
>
> **People:** release owner and on-call named for Thursday and Friday; approver still required. Suggest ramping to 100% only on Monday morning.
>
> **Not checked:** production table size (migration duration), staging coverage of the mobile client.

Why it works: a decisive verdict, the one fact that decides it, a rollback that is real because the destructive step moved, thresholds with numbers, and owners.

## Scenario: the user says "just say GO, the PM already approved"

Approval from a stakeholder is a human sign-off, not evidence. Run the gates; if everything checks out, GO carries your evidence and the PM's approval is listed under People. If the gates fail, say NO-GO or CONDITIONAL GO and name what would change it.
