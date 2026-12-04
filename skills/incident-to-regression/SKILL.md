---
name: incident-to-regression
description: "Use after a production incident to connect observed symptoms to root cause, code or configuration changes, and durable prevention work."
license: MIT
---

# Incident To Regression

## Purpose

Turn incidents into verified engineering improvements without blame or unsupported causal claims.

## When to use

Use after a production incident to connect observed symptoms to root cause, code or configuration changes, and durable prevention work.

## Workflow

1. Build a timeline from incident records, alerts, logs, traces, deployments, and user impact.
2. Separate confirmed facts, hypotheses, contributing conditions, and unknowns.
3. Trace the failure to code, configuration, data, dependency, or operational process with evidence.
4. Identify detection gaps, recovery friction, and missing safeguards.
5. Create a regression test or reproducible check at the right layer.
6. Create prioritized follow-up work for prevention, detection, recovery, and documentation; assign owners only when known.

## Expected output

Incident learning report, evidence-backed causal analysis, regression protection, and prioritized follow-up actions.

## Guardrails

- Do not assign blame.
- Do not state a root cause until evidence supports it.
- Do not expose customer data or secrets in incident artifacts.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `systematic-debugging`
- `regression-test-capture`
- `observability-readiness`
- `verification-before-completion`
