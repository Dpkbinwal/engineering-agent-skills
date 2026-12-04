# Examples

These scenarios are deliberately different from the eval fixtures, so the skill teaches the method rather than the answers.

## 1. Symptom patch vs root cause

**Report:** "Bookings for 2 March show up under 1 March on the calendar for our customers in Sydney."

**Bad:** subtract a day in the calendar view for Australian users, or hard-code `+11:00`. The complaint stops; the bug stays. It comes back at the daylight-saving change and hits every other non-UTC timezone.

**Good:**
1. Reproduce: create a booking at `2026-03-02T09:00` with timezone `Australia/Sydney` → stored as `2026-03-01T22:00Z` → the calendar groups by the UTC date → shows 1 March.
2. Hypotheses: wrong input from client (ruled out, payload has the correct local time); storage conversion (correct, UTC is fine); grouping uses UTC date instead of the booking's timezone (check).
3. Root cause: `groupByDay` calls `toISOString().slice(0, 10)`, which is the UTC day. It explains Sydney, and predicts the same error for any timezone east of UTC for morning bookings and west of UTC for evening bookings.
4. Fix: group by the date in the booking's own timezone. Regression tests for one timezone east and one west of UTC. Full suite passes.

## 2. "Just add a retry"

**Report:** "`invoice.test.js` failed in CI last night but passes locally. Probably flaky, add a retry."

**Good response:** keep the CI log, then look for what differs between CI and local: date, timezone, locale, test order, parallelism. Here CI runs in UTC and the test formats "today" in local time, so it fails between midnight UTC and local midnight. That's a real bug, not noise. A retry would hide it until a customer hits it.

## 3. Cannot reproduce

**Report:** "My timesheet shows 7.5 hours for an 8-hour shift. The calculation is broken."

**Good:** compute it from the code. Shifts over 6 hours deduct a 30-minute unpaid break (`policy/breaks.ts`), so 8h becomes 7.5h. That matches the documented policy. Report "could not reproduce a defect: behaviour matches the rule", show the numbers, and ask for the shift id in case a break was deducted twice. If the policy itself is wrong, that's a requirements question, not a bug fix. No code changes.

## 4. The three-strike rule

Two attempts to fix a race in a job queue (add a lock, then lengthen a timeout) both failed. Before a third tweak, go back to hypotheses: the logs show the same job id processed by two workers, so the cause is missing acknowledgement before visibility timeout, not lock scope. A third tweak to the lock would have failed too.
