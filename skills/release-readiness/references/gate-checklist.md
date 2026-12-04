# Release gate checklist

For each gate record: evidence (link, file:line, command output), or UNVERIFIED / BLOCKED / NOT RUN.

| Gate | Questions to answer |
|---|---|
| Scope | Does the candidate commit equal what was tested? Any unreviewed or unrelated commits? |
| CI | Which run, which commit? Passed / failed / skipped counts? Any job allowed to fail? |
| Tests | Is the changed behaviour covered by a test that fails without the change? |
| Migrations | Destructive or locking? Backward compatible with the previous app version? Tested on production-sized data? Order versus code deploy? |
| Compatibility | API, event, file-format or config changes that existing clients, jobs or partners cannot absorb? |
| Security | New inputs, permissions, secrets, dependencies with known advisories? |
| Performance | Hot path, query, payload or fan-out change with no measurement? |
| Flags and config | Default values safe? Flag removal date? Config present in every environment? |
| Observability | Dashboard and alert covering the new path? Runbook link? |
| Rollout | Stages, go and stop thresholds, who watches, how long per stage? |
| Rollback | Mechanism, owner, time to execute, data implications, last time exercised? |
| People | Release owner, on-call, approver, comms for support and affected teams? |
| Timing | Release window avoids freezes, weekends or unattended periods? |

## Rollback reality check

- Code rollback is safe only if the old code can read whatever the new code has already written.
- Dropped columns, rewritten values, merged records and deleted files need a backup you have restored at least once, or an explicit "roll forward only" decision.
- Emails, payments, webhooks and published events cannot be recalled; list them as irreversible effects.
