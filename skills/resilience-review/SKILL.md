---
name: resilience-review
description: "Use when code depends on networks, queues, databases, external services, background jobs, or asynchronous workflows."
license: MIT
---

# Resilience Review

## Purpose

Ensure failure behavior is deliberate, bounded, observable, and safe to retry.

## When to use

Use when code depends on networks, queues, databases, external services, background jobs, or asynchronous workflows.

## Workflow

1. List dependencies and failure modes: timeout, connection reset, partial response, overload, duplicate delivery, out-of-order events, and prolonged outage.
2. Check timeouts, retry limits, exponential backoff, jitter, circuit breaking, bulkheads, and concurrency limits.
3. Verify idempotency and deduplication for retried requests, webhook deliveries, and message consumers.
4. Check queue visibility/acknowledgement, dead-letter handling, poison messages, ordering assumptions, and replay procedures.
5. Review transaction boundaries and partial-success behavior across services.
6. Define degraded behavior, recovery signals, and tests for the highest-risk failure scenarios.

## Expected output

Dependency failure matrix, resilience gaps, recommended controls, and fault-injection or integration-test cases.

## Guardrails

- Do not add retries without considering idempotency and load amplification.
- Do not assume exactly-once delivery unless the system proves it.
- Do not hide partial failure behind a generic success response.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `api-contract-review`
- `database-change-review`
- `observability-readiness`
- `release-readiness`
