---
name: resilience-review
description: "Use when code calls a network service, queue, database, cache, file store or scheduled job, or when someone asks 'what happens if X is down/slow?', 'is this retry safe?', 'can this run twice?', 'will this double-send/double-charge?' or 'do we need a circuit breaker/DLQ?'. Builds a dependency failure matrix from the code (timeouts, retries, idempotency, partial failure, poison messages) and proposes bounded controls plus failure tests. Not for pure in-memory logic with no I/O or concurrency."
license: MIT
---

# Resilience Review

## Purpose

Make failure behaviour deliberate: every dependency call is bounded in time and attempts, safe to repeat, observable, and degrades in a known way. The output is a failure matrix grounded in file:line evidence, not a list of generic best practices.

## When to use

- A change adds or edits an HTTP/RPC call, queue consumer or producer, database write, cache read, cron job, or multi-step workflow.
- Someone asks "what if the provider is down?", "is it safe to retry?", "can this message arrive twice?", or "why did we send the SMS three times?".
- A retry, timeout, or batch size is about to be added or tuned.

**Not for:** pure computation with no I/O, or capacity planning (use `performance-budget-review`).

## Workflow

1. **Inventory dependencies.** `grep` for client calls, queue subscriptions, DB writes and scheduled entry points. Record each as a table row: caller `file:line`, dependency, sync or async, side effect (read, write, external effect such as email/payment/file).
2. **Check the time bound.** For every call, find the timeout (connect and total). A library default of "none" or "infinite" is a finding; quote the line or note that none is set. Check that the caller's timeout is shorter than its own caller's.
3. **Check retries.** Find who retries (client library, wrapper, queue redelivery, job scheduler) and multiply: three layers of 3 attempts is 27 calls. Require a cap, exponential backoff with jitter, a retry budget, and retries only on retryable errors (timeouts, 503, 429 honouring `Retry-After`), never on 4xx validation errors.
4. **Ask "what if this runs twice?" for every side effect.** Identify the idempotency mechanism: idempotency key sent to the provider, unique constraint, dedup table keyed by message ID, conditional update (`WHERE status = 'pending'`). "Check then act" without a lock or constraint is a race. Name the row that would be duplicated.
5. **Trace partial failure.** For each multi-step flow, list the point between steps where a crash leaves inconsistent state (DB commit succeeded, message publish failed). Look for a transactional outbox, saga with compensation, or a reconciliation job. If none, say what the user sees.
6. **Check messaging mechanics.** Ack timing (ack before work loses messages; ack after work needs idempotency), visibility timeout versus processing time, max delivery count, dead-letter queue with an alert and a replay procedure, ordering assumptions, and a poison message that crashes the consumer in a loop.
7. **Check overload behaviour.** Concurrency limits, bulkheads (one slow dependency must not exhaust the shared thread/connection pool), circuit breaker thresholds and half-open probing, queue depth limits, load shedding.
8. **Define degraded behaviour and signals.** For each dependency: fail fast, serve stale, queue for later, or reject, and which metric/log/alert shows it. Silence is a finding.
9. **Name the tests.** For the top risks, state a runnable fault-injection case: provider returns 503 for 30 s, response times out after the side effect succeeded, the same message delivered twice, consumer killed mid-batch. Run any that exist and report the output.
10. **Report** with the [failure matrix template](references/output-template.md), ordered by blast radius.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "Add 3 retries, that makes it reliable." | Retries multiply load during an outage and duplicate side effects. Cap, back off with jitter, and prove idempotency first. |
| "The provider is reliable." | You are reviewing your behaviour when it is not. Every dependency fails; the question is how your code reacts. |
| "The default timeout is fine." | Many clients default to no timeout. Find the value and write it down. |
| "Exactly-once delivery handles duplicates." | Almost no broker guarantees it end to end. Assume at-least-once and dedupe in the consumer. |
| "We return 200 and log the error." | A swallowed failure is silent data loss. Surface partial failure to the caller or a retry mechanism. |
| "We check if it exists before inserting." | Two workers pass the check together. Use a unique constraint or atomic upsert. |
| "A dead-letter queue is configured, so we are covered." | Without an alert, an owner and a replay path, a DLQ is a trash can. |
| "We can't test failures locally." | Stub the client to throw/timeout, or use a fault proxy. Otherwise label the row UNVERIFIED. |

## Output

A dependency failure matrix, ranked gaps with proposed controls, and fault-injection cases. Use [references/output-template.md](references/output-template.md); see [references/examples.md](references/examples.md) for a good and a bad review.

## Limits

- Reading code cannot show real provider behaviour, production timeout config, broker settings set in infrastructure, or load characteristics. Mark these `UNVERIFIED` and name who can confirm.
- Fault tests you did not execute are `NOT RUN`; tests needing a service you cannot reach are `BLOCKED`. Never describe a failure path as handled based on a comment or intent.
- Dynamic configuration (env vars, feature flags, service meshes that add retries) can change the picture; list what you could not see.

## Related skills

- `observability-readiness`
- `api-contract-review`
- `database-change-review`
- `release-readiness`
- `incident-to-regression`
