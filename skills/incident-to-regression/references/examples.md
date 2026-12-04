# Examples

These scenarios are deliberately different from the eval fixtures.

## Scenario: a bike-sharing app showed every bike as "unavailable" for 50 minutes

A config release changed the cache TTL. During the incident the unlock API returned 200 but with an empty bike list. Support got 90 tickets.

## Bad review

> **Root cause:** Jordan pushed a bad config without checking it. We need to be more careful and add more tests. Fixed by rolling back.

Why it fails:
- Blames a person and states a root cause with no mechanism.
- "More tests" and "be more careful" have no owner, test or verification.
- No timeline, no impact figures, no detection analysis (why did it take 50 minutes?).

## Good review

> **Summary:** From 14:10 to 15:00 UTC the map showed no available bikes for all users in two cities. Rollback of config v212 restored service.
>
> **Impact:** about 90 support tickets; unlock attempts dropped 71% versus the same hour last week (dashboard "Unlocks/min").
>
> **Timeline:** 14:10 config v212 applied (deploy log) | 14:12 availability endpoint returns empty lists (access log sample) | 14:31 first support ticket | 14:50 on-call paged by support, not by an alert | 15:00 rollback; list repopulates.
>
> **Confirmed:** v212 set `availability_ttl: 0` (`config/prod.yaml:14`); with TTL 0 the cache refresh returned an empty list on a lookup race (reproduced locally, command and output attached).
> **Hypothesis:** the empty result also depends on region count; not tested.
>
> **Contributing factors:** (1) config values were not validated against a minimum (`config/schema.json` has no bound); (2) no test covered TTL 0; (3) no alert on "empty availability list" (the endpoint stayed 200), so detection came from customers 40 minutes later; (4) rollback required a manual multi-step process.
>
> **Root cause:** TTL 0 triggering the empty refresh (reproduced). Other factors above allowed it to reach users and last 50 minutes.
>
> | # | Type | Action | Owner | Verified by |
> |---|---|---|---|---|
> | 1 | Prevent | Schema minimum of 5 s on `availability_ttl` | Platform lead | CI test: config with 0 fails validation |
> | 2 | Detect | Alert when availability list is empty for 3 min | On-call team | Staging synthetic: empty list pages within 5 min |
> | 3 | Recover | One-command config rollback in runbook | UNASSIGNED | Drill under 10 min |

Why it works: blameless, facts separated from the hypothesis, one proven mechanism plus the contributing conditions, and each action is checkable.

## Scenario: no logs survive

If log retention expired, the honest timeline has gaps marked and the cause section says "not established", with the evidence that would settle it and who holds it. It does not say "probably the cache".
