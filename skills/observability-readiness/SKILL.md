---
name: observability-readiness
description: "Use when adding or changing production behavior that needs to be diagnosable through logs, metrics, traces, alerts, and operational context."
license: MIT
---

# Observability Readiness

## Purpose

Make failures and performance regressions diagnosable without exposing sensitive data.

## When to use

Use when adding or changing production behavior that needs to be diagnosable through logs, metrics, traces, alerts, and operational context.

## Workflow

1. Identify critical operations, dependencies, service-level indicators, and failure modes.
2. Check structured logs for consistent severity, useful context, and correlation/trace identifiers.
3. Check metrics for traffic, errors, latency, saturation, queue depth, and business outcomes where appropriate.
4. Check distributed tracing across service and async boundaries, including propagation of context.
5. Review dashboards and alerts for actionable thresholds, ownership, noise, and runbook links.
6. Verify sensitive data is redacted and telemetry overhead is acceptable.

## Expected output

Observability gap list, required log/metric/trace fields, alert suggestions, dashboard/runbook needs, and verification evidence.

## Guardrails

- Do not log secrets, tokens, payment data, or unnecessary personal data.
- Do not create alerts without an owner and action.
- Do not claim end-to-end tracing if context propagation is unverified.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `resilience-review`
- `release-readiness`
- `incident-to-regression`
- `security-boundary-review`
