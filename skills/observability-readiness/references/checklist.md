# Observability checklist

Cite file:line for every item you mark present. Mark absent items as gaps.

## Logs
- [ ] Structured key/value output, not concatenated strings.
- [ ] Every log line has: operation, outcome, duration (where relevant), and one correlation id (request, job or message id).
- [ ] Failures logged once, at the layer that handles them, with the error class and cause. No log-and-rethrow duplicates and no empty `catch`.
- [ ] Severity is meaningful: ERROR means someone may need to act; expected user mistakes are INFO or WARN.
- [ ] Retries log attempt number and the final outcome.

## Correlation and tracing
- [ ] The inbound id is read from the incoming header or message attribute, or generated once at the edge.
- [ ] Forwarded on outgoing HTTP calls, queue messages, scheduled follow-ups and thread or worker hand-offs.
- [ ] The id appears in log lines (logging context, not manual string building).
- [ ] Spans exist for each external call and queue hop, with attributes for outcome and size, not payloads.

## Metrics
- [ ] RED per operation: request rate, error count or ratio, duration histogram.
- [ ] USE per resource: pool or worker utilisation, queue depth and oldest-message age, error count.
- [ ] A business outcome counter (bookings created, emails sent) so "healthy but doing nothing" is visible.
- [ ] Labels are bounded (route template, status class, dependency name), never ids or raw URLs.

## Alerts, dashboards, runbooks
- [ ] At least one alert on a user-facing symptom with threshold, window, severity, owner.
- [ ] Jobs: a freshness alert (time since last success).
- [ ] A dashboard shows the RED signals and key dependencies on one screen.
- [ ] The alert links a runbook: what it means, first three checks, who to escalate to.

## Safety
- [ ] No secrets, tokens, auth headers, passwords, full card or national ids, or raw personal data in logs, spans or metric labels.
- [ ] Request and response bodies are not logged wholesale; allow-list fields instead.
- [ ] Sampling and log volume are acceptable for the busiest route.
