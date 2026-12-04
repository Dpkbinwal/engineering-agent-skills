# UI review template

```markdown
**Scope:** <screen / component / flow, and branch or commit reviewed>

**Verdict:** <Ready | Ready after N fixes | Not ready: N blocking>

## State matrix

| Component | Loading | Empty | Error | Partial | Success | Disabled | Evidence |
|---|---|---|---|---|---|---|---|
| <Playlist list> | spinner | MISSING (blank) | toast, no retry | n/a | list | n/a | `List.tsx:40-88` |
| <Create form> | button busy | n/a | inline | n/a | redirect | blocked while saving | `Form.vue:12` |

## Findings

| # | Severity | Where | Steps to reproduce | Expected | Actual |
|---|---|---|---|---|---|
| 1 | Blocking | `Form.vue:57` | Double-click Save | One request | Two records created |
| 2 | Major | `List.tsx:61` | Name with 120 chars | Wraps or truncates | Overflows card |

## Checks run

| Check | Command or method | Result | Status |
|---|---|---|---|
| Component tests | `<command>` | 34 passed, 0 failed | PASSED |
| Mobile 320 px walkthrough | not available here | needs a browser | BLOCKED |
| Server-side validation shown | read only | not exercised | UNVERIFIED |

**Not covered:** <states, devices, locales not exercised>
```

## Rules

- Severity: Blocking (data loss, dead end, duplicate side effect), Major (confusing or broken for some users), Minor (polish).
- Every matrix cell cites code or says MISSING. Never leave a cell blank.
- Use only PASSED, FAILED, NOT RUN, BLOCKED, UNVERIFIED for status.
