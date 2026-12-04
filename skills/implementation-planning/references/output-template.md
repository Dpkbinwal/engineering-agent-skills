# Implementation plan template

```markdown
# Plan: <change in one sentence>

**Acceptance criteria:** <testable bullets>
**Decided:** <decision> (by <who>) · **Assumptions:** <A1, A2>

## Tasks (in order)
### T1. <imperative title>
- **Files:** `<path:line>`, `<path>`
- **Interface / contract:** <signature, schema, payload, or "none">
- **Depends on:** <none | T#>
- **Proof:** `<command>` expected <result>, or <observable check>
- **State after:** <builds and passes / deployable / behind flag X>

### T2. ...

## Ordering rationale
<why this sequence keeps each intermediate state safe; expand, migrate, contract steps marked>

## Risks and rollback
| Task | Risk | Rollback |
|---|---|---|
| T# | <risk> | <how to undo, or "irreversible: needs approval"> |

## Out of scope
- <tempting item> (follow-up: <where noted>)

## Open questions
| # | Question | Owner | Blocks |
|---|---|---|---|
| Q1 | <question> | <who> | T# |

## Verification status
<Planned only. Nothing run unless listed here with command and output.>
```
