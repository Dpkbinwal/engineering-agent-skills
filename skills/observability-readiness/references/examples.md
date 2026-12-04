# Examples

These scenarios are deliberately different from the eval fixtures.

## Scenario: a nightly job that sends appointment reminders by SMS

The change adds `send_reminders` (cron, 02:00), which reads tomorrow's appointments, publishes one message per patient to a queue, and a consumer calls an SMS provider.

## Bad review

> Looks good. The job logs "reminders sent" at the end, and errors are caught and printed. You could add some dashboards later.

Why it fails:
- No signal: nobody is told if the job does not run or sends 0 reminders.
- "Caught and printed" swallows failures; nothing counts them.
- Nothing about whether the id survives the queue or whether phone numbers appear in logs.
- Defers monitoring to "later", which means after the first silent failure.

## Good review

> **Verdict: Ready with gaps (3 must-fix).**
>
> | # | Severity | Evidence | Gap | Fix |
> |---|---|---|---|---|
> | 1 | Must-fix | no alert or heartbeat found | A skipped or empty run is invisible | Emit `reminder_job_last_success_timestamp` and `reminders_enqueued_total`; page if no success for 26 h or if enqueued is 0 on a day with appointments. Owner: messaging team; runbook link required |
> | 2 | Must-fix | `jobs/reminders.py:61` publishes `{patient_id}` only; `consumers/sms.py:19` starts a new log context | Job run id is lost at the queue, so one failed SMS cannot be tied to its run | Add `run_id` to message attributes and bind it in the consumer's logging context |
> | 3 | Must-fix | `consumers/sms.py:34` logs the full provider request, including the phone number | Personal data in logs | Log `patient_id` and provider status code only |
> | 4 | Should-fix | `consumers/sms.py:40` bare `except: print(e)` | Provider failures counted nowhere | Count `sms_send_total{outcome}` and log once at ERROR with the status |
>
> **Verification status:** code read in the three files above. Whether the monitoring tool already has a rule for this job is UNVERIFIED (no access). Thresholds are starting values; tune after one week of data.

Why it works: one pageable symptom per failure mode, a precise broken hop with file:line, a redaction finding, and honest labels for what could not be checked.

## Scenario: "just add some logging to the checkout-style endpoint"

A good response still asks what the on-call question is ("is it failing, slow or just quiet?") and adds the operation outcome log, the duration histogram and an error-ratio alert, not 20 debug lines. Debug logs on a hot path are a cost finding.
