# Code review template

```markdown
**Verdict:** <Approve | Approve with comments | Request changes>
**Intent as understood:** <one sentence>
**Scope:** files read: <list>; not read: <list>; tests: <command and result | NOT RUN>

## Blocking
**B1. <short title>**: `path/file.ext:LINE`
- Scenario: <concrete input or sequence> -> <what goes wrong>
- Impact: <who or what is hurt>
- Fix direction: <what to change; not necessarily code>

## Should-fix
**S1. <title>**: `path/file.ext:LINE` ... (same fields)

## Test gaps
- `<behaviour>` has no test that fails if reverted (changed at `file:LINE`).

## Delegated reviews
| Area | Skill | Status |
|---|---|---|
| Public contract | `api-contract-review` | <summary or PENDING> |
| Auth / input | `security-boundary-review` | <summary or PENDING> |

## Nits (non-blocking)
- `file:LINE`: <one line>. (Omitted when Blocking items exist, except a short count.)

**Unverified:** <runtime behaviour, other repos, data>
```

## Severity guide

| Severity | Examples |
|---|---|
| Blocking | Wrong result for valid input, data loss or corruption, authorization gap, injectable input, breaking an existing contract, risky logic with no test |
| Should-fix | Missing edge-case handling, weak error messages on a common path, test that cannot fail, avoidable cost on a hot path |
| Nit | Naming, formatting, comment wording, equivalent idioms |
