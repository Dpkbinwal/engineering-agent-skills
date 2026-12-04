---
name: observability-readiness
description: "Use before shipping or changing production behaviour (a new endpoint, background job, queue consumer, payment or third-party integration) and whenever asked 'will we be able to debug this?', 'what should we log or monitor?', 'add logging/metrics/alerts', or 'how would we know if it breaks?'. Checks structured logs, trace/correlation ids across async hops, RED/USE metrics, one pageable alert, redaction, dashboard and runbook. Not for diagnosing a bug that is already happening (use systematic-debugging)."
license: MIT
---

# Observability Readiness

## Purpose

Make sure that when this change fails or slows down at 3 a.m., the on-call person is told, can find the failing request, and can see why, without leaking sensitive data. Readiness means someone would be paged on a real symptom, not that logging exists.

## When to use

- A new or changed endpoint, job, consumer, scheduled task, or external integration is heading to production.
- Someone asks "how would we know if this breaks?", "what should we monitor?" or "can we debug this in production?".
- A PR adds `print`/`console.log`, ad-hoc metrics, or an alert nobody owns.

**Not for:** debugging a failure that is already happening, or code with no production runtime (use `systematic-debugging`).

## Workflow

1. **List the critical operations and their failure modes.** Name the user-visible action (for example "book a delivery slot"), each dependency it calls (database, queue, third-party API) and how each can fail: error, timeout, slow, silently dropped. Write one row per operation.
2. **Define the service-level signal.** For each operation state what "healthy" means in one sentence ("95% of slot bookings finish under 800 ms, under 1% errors"). If nobody can say, that is the first gap.
3. **Check logs against the [checklist](references/checklist.md).** Open the changed code and cite file:line for: structured (key/value) output, one log per failure with severity, operation name, outcome, duration, and the request, job or message id. Flag string-concatenated messages and log-and-swallow patterns.
4. **Follow the id across every boundary.** Trace one request: HTTP entry, outgoing calls, queue publish, consumer, retry, scheduled follow-up. At each hop cite the line that reads and forwards the trace or correlation id (headers, message attributes, job payload). Any hop that starts a new id is a break.
5. **Check metrics.** Services need Rate, Errors, Duration (RED); resources (pools, queues, workers, disks) need Utilisation, Saturation, Errors (USE). Name the metric, its type, and its labels. Reject unbounded labels (user id, URL with ids).
6. **Check there is an alertable signal.** Find or propose one alert on a user-facing symptom (error ratio, latency percentile, queue age, missing heartbeat for a job). Each alert needs a threshold with a window, an owner, and a runbook link. An alert with no action is noise; say so.
7. **Check redaction.** Grep logged fields and span attributes for tokens, passwords, card or national ids, emails, full request bodies, and auth headers. Record each hit as file:line.
8. **Check cost and cardinality.** Per-request debug logs in a hot path, high-cardinality labels and 100% trace sampling on busy routes are findings.
9. **Report with the [readiness template](references/output-template.md).** List gaps by severity, then the exact fields, metrics and alerts to add. Do not claim end-to-end tracing unless step 4 found every hop.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "We already log errors." | Logs tell you after someone looks. Who gets paged, on what threshold? |
| "We'll add monitoring after launch." | The first incident is the launch. Ship the alert and runbook with the change. |
| "Tracing is configured, so it works end to end." | Context is dropped at queues, thread pools and retries. Cite the propagation line at each hop. |
| "Log the whole request body, it helps debugging." | Bodies carry secrets and personal data. Log ids and field names, not values. |
| "Alert on every error." | Pages with no action train people to ignore them. Alert on symptoms with a threshold and runbook. |
| "CPU and memory dashboards cover it." | They do not show failed bookings or a stuck queue. Add RED for the operation. |
| "A request id label on the metric is useful." | Unbounded labels blow up metric storage. Put ids in logs and traces. |
| "It is a background job, nobody watches it." | Silent jobs fail silently. Emit last-success time and alert on its age. |

## Output

A readiness report: signal definitions, a gap table with severity and file:line, the fields, metrics and alert to add, and what was not verified. See [references/output-template.md](references/output-template.md), [references/checklist.md](references/checklist.md) and [references/examples.md](references/examples.md).

## Limits

- You can read instrumentation code, not what production actually emits. Label runtime claims (traces joining, alerts firing, dashboards existing) UNVERIFIED unless you saw output. Label checks needing access you lack BLOCKED; say NOT RUN for any query you did not execute.
- You cannot judge thresholds without real traffic data; propose them and mark them as starting values.
- Telemetry backends differ; describe the signal, not a vendor feature.

## Related skills

- `resilience-review`
- `release-readiness`
- `incident-to-regression`
- `security-boundary-review`
- `performance-budget-review`
