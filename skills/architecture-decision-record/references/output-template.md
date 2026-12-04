# ADR template

Use the repository's own template and numbering if one exists. Otherwise:

```markdown
# ADR-<NNNN>: <short decision title in the imperative>

- **Status:** Proposed | Accepted | Superseded by ADR-<N> | Deprecated
- **Date:** <YYYY-MM-DD>
- **Owner / decider:** <name or role>
- **Related:** <issues, PRs, code paths, earlier ADRs>

## Context
<Problem, constraints, and evidence with sources. Mark unmeasured numbers ESTIMATE.>

## Decision drivers
1. <must-have or highest priority>
2. <next>
3. <next>

## Options considered
### Option A: <name> (keep current / do nothing, if viable)
- How it works here: <one or two sentences>
- Pros: <...>
- Cons: <...>
- Operational cost: <on-call, monitoring, upgrades, backups, run cost, exit cost>

### Option B: <name>
- (same four bullets)

## Comparison
| Driver | Option A | Option B |
|---|---|---|
| <driver 1> | <fact> | <fact> |
| <driver 2> | <fact, or UNVERIFIED: check by <spike>> | <fact> |

## Decision
We will <chosen option> because <reasons tied to the drivers>.

## Consequences
- Easier: <...>
- Harder: <...>
- Follow-up work: <tasks, runbooks, alerts, docs>
- New risks: <...>

## Revisit when
<Measurable trigger, e.g. "p95 queue latency above 30s for a week" or "monthly cost above $X">.
```
