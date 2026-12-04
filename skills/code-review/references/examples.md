# Examples

These scenarios are deliberately different from the eval fixtures.

## Scenario: PR "Add late fee to library checkouts" (12 lines)

The diff adds `late_fee(days_overdue)` at `fees.py:14`, returning `days_overdue * 0.25` capped at 10, and applies it in `checkout.py:52`. The handler reads `member.card_balance`. Tests: one case, 3 days overdue.

## Bad review

> Nice work! A few thoughts:
> - Variable `d` could be named `days`.
> - Prefer an f-string on line 53.
> - Add a docstring.
> LGTM.

Why it fails:
- All nits; no correctness or security thinking.
- No file:line for real issues, no scenario, no scope.
- Approves without noting that a negative `days_overdue` (early return) produces a negative fee, which credits the member.

## Good review

> **Verdict: Request changes.**
> **Intent:** charge 25 cents per overdue day, capped at 10, at checkout.
> **Scope:** read `fees.py`, `checkout.py`, `tests/test_fees.py` in full and the callers of `late_fee`; ran `pytest tests/test_fees.py` -> 1 passed; full suite NOT RUN.
>
> **B1. Negative days produce a negative fee**: `fees.py:14`
> - Scenario: a member returns a book 2 days early, so `days_overdue = -2` and `late_fee` returns -0.50. `checkout.py:52` subtracts it from the amount due, giving the member a credit.
> - Impact: money loss; repeatable by any member.
> - Fix direction: clamp with `max(0, days_overdue)`; test early returns.
>
> **B2. Fee is applied after the balance check**: `checkout.py:52` vs `:47`
> - Scenario: balance 1.00, fee 2.00; the check passes at 47, the member leaves with a negative balance.
> - Fix direction: compute the fee before the check.
>
> **Test gaps:** only the 3-day case; no 0, negative, or cap-boundary case (`fees.py:15`).
>
> **Delegated:** database-change-review not needed (no schema change). Contract change for the `/checkout` response: PENDING `api-contract-review`, the response now includes `fee`.
>
> **Nits omitted** (2 small naming items) until blockers are fixed.

Why it works: correctness findings with a concrete scenario, honest scope and test status, a specialist hand-off rather than a guess, and nits held back.

## Scenario: "LGTM it, it's a one-line config change"

Read the one line and where it is consumed. If it changes a timeout from 30 s to 0 and a caller treats 0 as "no timeout", that is a Blocking finding. A one-line diff still gets a verdict with scope stated.
