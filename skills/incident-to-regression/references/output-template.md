# Incident review template

```markdown
# Incident review: <short neutral title>

**Status:** <Draft | Reviewed>   **Severity:** <level>   **Date:** <date, timezone>

**Summary:** <2-3 sentences: what users experienced, for how long, how it ended>

**Impact:** <who, how many, duration, what data or money was affected, and how it was measured>

## Timeline (facts only)
| Time (TZ) | Event | Source |
|---|---|---|
| 09:02 | Deploy 4.18 started | deploy log |
| 09:14 | Error ratio on /search rises above 5% | dashboard |
| 09:41 | First customer report | support ticket |
| 10:05 | Rolled back to 4.17; errors stop | deploy log, dashboard |
| 09:14-09:41 | GAP: no alert fired (27 min undetected) | alert history |

## Analysis
**Confirmed facts:** <each with source or file:line>
**Hypotheses (not confirmed):** <statement, what would confirm or reject it>
**Unknowns:** <what we could not determine, who might know>

## Contributing factors
| Layer | Factor | Evidence |
|---|---|---|
| Trigger | <what started it> | <source> |
| Code or config | <why the system allowed it> | `file:line` |
| Testing | <why it was not caught> | <test gap> |
| Detection | <why it took N min to notice> | <alert gap> |
| Recovery | <why it took N min to fix> | <missing runbook, slow rollback> |

**Root cause:** <only if reproduced or the mechanism is shown; otherwise "not established">

## Regression protection
<test name and boundary, red/green evidence or NOT RUN with reason>

## Prevention items
| # | Type | Action | Owner | Due/priority | Verified by |
|---|---|---|---|---|---|
| 1 | Detect | Alert on search error ratio > 2% for 5 min | <role or UNASSIGNED> | <date> | Synthetic failure in staging pages on-call |
| 2 | Prevent | Reject deploys where config schema check fails | <role> | <date> | CI test with a bad config fails the build |
| 3 | Recover | Add one-command rollback to runbook | <role> | <date> | Drill: rollback completed in under 10 min |

**Evidence labels:** <UNVERIFIED / BLOCKED / NOT RUN items>
```
