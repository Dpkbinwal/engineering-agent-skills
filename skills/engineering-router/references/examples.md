# Examples

These scenarios are deliberately different from the eval fixtures.

## 1. Typo

"Fix 'recieve' in the onboarding email template."

> **Type:** trivial. **Risk:** low (no signals).
> **Route:** edit → `verification-before-completion` (check the template still renders).

Running `requirements-grill` or `change-impact-analysis` here is waste.

## 2. Feature touching money

"Let customers pause their subscription."

> **Type:** feature. **Risk:** high. Signals: money (billing), contract (the `status` field is read by the billing job and the analytics export), unclear requirements.
> **Route:** `requirements-grill` → `domain-modeling` (new state) → `change-impact-analysis` → `implementation-planning` → `test-driven-change` → `minimal-diff-implementation` → `code-review` → `verification-before-completion`
> **Skipped:** `codebase-onboarding` (already explored this repo).
> **Needs a human first:** what billing does while paused.

## 3. Slow page

"The reports page takes 12 seconds."

> **Type:** performance. **Risk:** medium. Signals: production impact, likely a database change.
> **Route:** `performance-budget-review` (agree a target, e.g. p95 < 2s) → `query-performance-review` → `database-change-review` → `migration-safety-review` (if an index on a large table) → `verification-before-completion`

## 4. Bug in shared code

"Dates show a day early for Australian users."

> **Type:** bug. **Risk:** medium. Signals: shared date helper used across modules, customer-facing.
> **Route:** `systematic-debugging` → `regression-test-capture` → `change-impact-analysis` (other callers of the helper) → `minimal-diff-implementation` → `verification-before-completion`
