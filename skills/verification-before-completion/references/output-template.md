# Verification ledger template

Copy this structure into the completion report. Keep it short; the table carries the evidence.

```markdown
**Verdict:** <Done | Not done: N failing | Done locally, M items unverified>

| Claim | Check (command or method) | Result | Status |
|---|---|---|---|
| <behaviour that was requested> | `<command>` | <counts or quoted output> | PASSED |
| No regressions in <area> | `<full test command>` | 19 passed, 0 failed | PASSED |
| <thing outside reach> | none available here | needs <system/person/command> | UNVERIFIED |

**Diff check:** `git diff --stat` shows <files>; <nothing unexpected | note anything odd>.

**Remaining risks:** <behaviour changed but not covered by any test; follow-ups>.
```

## Status rules

| Status | Use when | Must include |
|---|---|---|
| PASSED | Ran after the last edit and succeeded | Command and a count or key output line |
| FAILED | Ran and failed | Failing test or error line, quoted |
| NOT RUN | Could have run, didn't | The reason |
| BLOCKED | Cannot run in this environment | What is missing (access, service, credentials) |
| UNVERIFIED | No check in reach can prove it | What would prove it, and who can run it |

## Verdict rules

- Any FAILED row → the verdict is **Not done**.
- Only PASSED rows → **Done**.
- PASSED plus UNVERIFIED/BLOCKED/NOT RUN → **Done locally**, listing what remains unverified. Never just "Done".
