# Onboarding map template

```markdown
# <Subsystem> map (commit <sha or date>)

**Scope:** <the slice explored and why; what was deliberately not explored>

## Commands (run, not just read)
| Purpose | Command | Result |
|---|---|---|
| Install | `<cmd>` | OK / BLOCKED: <error> |
| Build | `<cmd>` | OK / NOT RUN: <why> |
| Test (narrow) | `<cmd>` | `<N passed, M failed, time>` |
| Run locally | `<cmd>` | <port / log line seen> |

## Entry points
- `<file:line>`: <HTTP route / CLI command / job / consumer> (CONFIRMED)

## One traced path: <name the request or job>
`<file:line>` receives -> `<file:line>` validates -> `<file:line>` business rule -> `<file:line>` persists to <store> -> `<file:line>` calls <external service>

## Structure
- **Modules and dependency direction:** <a -> b -> c>
- **Data stores and owners:** <table/bucket/queue: owning code path>
- **Config and secrets read at:** `<file:line>`
- **Generated or vendored (do not edit):** `<path>`
- **Owners:** <CODEOWNERS entry or top committers for the path>

## Tests
- `<dir>`: <unit/integration/e2e>; covers the traced path: <yes/no>; suite time <t>

## Claims by confidence
| Claim | Status | Evidence |
|---|---|---|
| <claim> | CONFIRMED / INFERRED / UNKNOWN | `<file:line>` or command |

## Open questions
1. <question> (who can answer)
```

Keep it to about one page. Link paths, do not paste code.
