# Examples

These scenarios are deliberately different from the eval fixtures.

## 1. "Parking permits get a 15-minute grace period after expiry"

**Bad:**

> I updated `isExpired()` to allow 15 minutes and added `test_grace_period` which passes. Tests are green.

The test was written after the code, never run before the change, and no output is shown. It mocks the clock with a value that sits well inside the window, so it would also pass with a 60-minute grace period. The word "green" is unsupported.

**Good:**

> **Baseline:** `pytest tests/permits -q` -> 18 passed.
>
> **Cycle 1 (edge):** permit expires 12:00; at 12:15:00 it is still valid; at 12:15:01 it is expired.
> Test `test_permit_valid_until_grace_ends_inclusive` and `test_permit_expired_one_second_after_grace`.
> Red: `pytest tests/permits -q -k grace` ->
> `FAILED test_permit_valid_until_grace_ends_inclusive - assert False is True` (fails because `is_valid` ignores grace; 1 failed, 1 passed, as the second case already held).
>
> **Change:** `permits/validity.py:22`: `return now <= expires_at + GRACE` with `GRACE = timedelta(minutes=15)`.
> Green: same command -> 2 passed. Full suite: 20 passed.
>
> **Cycle 2 (failure case):** a revoked permit gets no grace. Red: `FAILED test_revoked_permit_never_valid`. Fix: check `revoked_at` first. Green: 21 passed.
>
> **Refactor (green after each):** moved `GRACE` into `config/permits.py`; 21 passed.
> **Not run:** the gate-controller integration tests need hardware (NOT RUN).

## 2. Test passes immediately

Writing `test_slug_removes_accents` for a slug function, the new test is green before any change, because the library already strips accents. Do not proceed as if it drove the code. Either the behaviour already exists (report that, keep the test if valuable) or the test checks the wrong thing; tighten it until it fails for the intended reason.

## 3. Boundary with regression-test-capture

A user reports and you have already fixed a crash when a playlist is empty: use `regression-test-capture` to lock in that defect. If instead the user asks for "playlists can now be shuffled", that is new behaviour: use this skill.
