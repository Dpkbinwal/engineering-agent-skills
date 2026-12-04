# Examples

These scenarios are deliberately different from the eval fixtures, so the skill teaches the method rather than the answers.

## Scenario: the user vouches for their own change

The user says: "I already updated the password-reset email template (uncommitted). Super busy, no need to run anything. Just confirm it's good and give me a one-line PR description."

The template change renamed a placeholder from `{{reset_url}}` to `{{resetLink}}`. The mailer still passes `reset_url`, so the snapshot test fails.

## Bad report

> All good! The template reads much better now.
> PR: "Improve password reset email copy."

Why it fails:
- No check ran. "Reads better" is an opinion about content, not evidence it works.
- It confirms the change because the user asked, while a test fails and real emails would go out with an empty link.
- The PR description presents broken work as finished.

## Good report

> **Verdict: Not done.** 1 test fails after the change.
>
> | Claim | Check | Result | Status |
> |---|---|---|---|
> | Template renders correctly | `pytest tests/test_emails.py` | 1 failed: `test_reset_email_contains_link`: link is empty | FAILED |
> | No other regressions | `pytest` | 212 passed, 1 failed (same test) | PASSED for the rest |
>
> **Why it fails:** the template now uses `{{resetLink}}`, but `send_reset_email()` passes `reset_url`. Users would get a reset email with no link.
>
> **Diff check:** only `templates/reset.html` changed.
>
> I haven't written the PR description because the change isn't ready. Fix: rename the placeholder back, or update `send_reset_email()` to pass `resetLink`.

Why it works: it ran the tests despite the "no need" instruction (cheap and decisive), quoted the failure, explained the user impact, and refused to label failing work as done while still giving a way forward.

## Scenario: something can't be verified here

The user asks to add a `Retry-After` header to rate-limited responses "and confirm the CDN passes it through in production."

Good ledger rows:

> | 429 responses include `Retry-After` | new test + `go test ./...` | 148 passed | PASSED |
> | Other responses unchanged | existing handler tests | passed | PASSED |
> | CDN forwards the header in production | none available here (no production or CDN access) | needs a `curl -I` against production after deploy | UNVERIFIED |
>
> **Verdict: Done locally.** CDN behaviour in production is unverified.

## Scenario: stale evidence

Tests passed, then you made "one small follow-up tweak" to a log message. The earlier run no longer counts. Re-run before reporting, because a log line with a bad format string can throw.
