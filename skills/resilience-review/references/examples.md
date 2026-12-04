# Examples

Scenarios are deliberately different from the eval fixtures.

## Scenario: appointment reminders by SMS

A clinic app runs `send_reminders()` every 5 minutes. For each appointment starting within 24 h it calls an SMS provider, then sets `reminded = true`. A developer asks: "Patients sometimes complain about duplicate texts. Add 3 retries to the SMS call."

## Bad review

> Add `retry(3)` around `sms.send()` with a 1 s sleep. Also add a try/except that logs failures so the job never crashes.

Why it fails:
- A timeout after the provider accepted the message now sends up to four texts, so it makes the complaint worse.
- Fixed 1 s sleeps from many workers retry in lockstep against a struggling provider.
- Catching and logging hides the failure; `reminded` may be set for messages never sent.
- It never asked what happens if the job overlaps itself (it runs every 5 minutes; a slow run overlaps the next).

## Good review

> **Verdict: 3 high-risk gaps.**
>
> | # | Call | Timeout | Retries | Repeat-safe? | Partial failure |
> |---|---|---|---|---|---|
> | 1 | `reminders.py:58` `sms.send()` | none (client default is unbounded) | none, but scheduler re-runs every 5 min | No | SMS sent, crash before `reminded = true` (line 63): next run texts again |
> | 2 | `reminders.py:30` select pending | n/a | n/a | No: no lock, two overlapping runs read the same rows | duplicates |
>
> **Gaps**
> 1. No timeout on `sms.send()` (`reminders.py:58`): a hung provider stalls the whole run and causes overlap. Set connect 2 s / total 5 s.
> 2. Mark-after-send is not atomic. Claim the row first (`UPDATE ... SET status='sending' WHERE id=? AND status='pending'`, check affected rows = 1), send with `Idempotency-Key = appointment_id + reminder_type` if the provider supports it, then set `sent`. A stale `sending` row older than 10 min is retried by a sweeper.
> 3. Retries, once added, must be bounded: max 3 attempts, exponential backoff with full jitter, only for timeouts/5xx/429, and stop when the appointment start time passes. Add a circuit breaker so a provider outage does not make every run take 5 s x N rows.
>
> **Fault cases (NOT RUN, no provider sandbox in reach):** provider times out after accepting; two runs overlapping; provider returns 429 with `Retry-After: 60`.
> **UNVERIFIED:** whether the provider honours idempotency keys (ask the provider docs owner).

Why it works: it found the cause of the duplicates in the code (`:58` to `:63` gap), refused to add retries before idempotency, tied every claim to a line, and labelled what could not be run.
