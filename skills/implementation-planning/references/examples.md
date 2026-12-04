# Examples

These scenarios are deliberately different from the eval fixtures.

## 1. "Plan: let volunteers sign up for recurring weekly shifts, not just single shifts"

**Bad plan:**

> 1. Update the database.
> 2. Update the backend.
> 3. Update the frontend.
> 4. Add tests.

No files, no interfaces, no proof per step, no safe order (backend deployed before the schema exists breaks production), nothing out of scope.

**Good plan (abridged):**

> **Acceptance:** a volunteer can choose "every Tuesday for 8 weeks"; existing single sign-ups behave unchanged.
>
> **T1. Add `series_id` (nullable) to `shift_signups`.**
> Files: `db/migrations/0042_add_series_id.sql`, `models/signup.py:18`. Depends on: none. Proof: migration applies and rolls back on a scratch DB; `pytest tests/models` green. State after: deployable; column unused.
>
> **T2. Write failing tests for series creation** (8 rows, same `series_id`, skips full shifts and reports them). Files: `tests/test_signup_series.py`. Proof: run, see 3 failures for the right reason.
>
> **T3. Implement `create_series(volunteer, start_shift, weeks)`.** Files: `services/signup.py:60`. Interface: returns `{created: [...], skipped: [{shift_id, reason}]}`. Depends: T1, T2. Proof: T2 tests pass; full suite green.
>
> **T4. Expose `POST /signups/series` behind `recurring_signups` flag.** Files: `api/signups.py:33`, `openapi.yaml`. Proof: contract test; flag off returns 404.
>
> **T5. UI form and calendar badge.** Files: `ui/SignupForm.tsx`, `ui/Calendar.tsx:90`. Proof: component tests; manual check NOT RUN until staging.
>
> **Risks:** T1 is additive and reversible. T4 is the first user-visible change; roll back by turning the flag off.
> **Out of scope:** editing or cancelling an entire series (follow-up), reminder emails per series, reporting.
> **Open:** Q1 who may sign up for 8+ weeks? Owner: coordinator. Blocks T4.

## 2. When to skip

"Change the button label from Save to Apply." One file, no consumers. Make the edit; no plan.

## 3. Requirements still open

"Plan the rollout of a points system" where nobody has said how points expire. Stop and run `requirements-grill`; a plan around a guessed expiry rule bakes it into tasks.
