# Failure matrix template

```markdown
**Scope:** <flow or change reviewed>

**Verdict:** <N high-risk gaps | no blocking gaps | cannot assess: <why>>

## Dependency failure matrix

| # | Call (file:line) | Dependency | Timeout | Retries (all layers) | Repeat-safe? | Partial failure | Degraded behaviour | Evidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `src/x.py:41` | <SMS provider> | none set | 3 x client + queue redelivery | No: no key | DB updated, send unknown | <none> | Confirmed |
| 2 | `jobs/y.py:12` | <object store> | 10 s | none | Yes: overwrite same key | n/a | <fail job, alert> | Confirmed |

## Gaps, ranked by blast radius

1. **<Title>** (High/Med/Low). `file:line`. What happens: <user/data impact>. Control: <timeout / idempotency key / outbox / DLQ + alert>. 
2. ...

## Fault cases to run

| Case | How to inject | Expected | Status |
|---|---|---|---|
| <Provider 503 for 30 s> | stub returns 503 | bounded retries, one send, alert | NOT RUN |
| <Response lost after success> | timeout after provider accepts | no duplicate send | NOT RUN |

**Unverified / limits:** <prod config, broker settings, other services>
```

## Rules

- Every row cites a file:line or is labelled UNVERIFIED.
- "Repeat-safe?" names the mechanism (key, constraint, conditional update) or says No.
- Status uses PASSED, FAILED, NOT RUN, BLOCKED or UNVERIFIED only.
