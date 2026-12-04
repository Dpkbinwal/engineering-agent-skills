# Migration plan template

```markdown
**Change:** <what the migration does, in one sentence> -- engine/version: <...>

**Verdict:** <Safe to run as phased | Needs changes | Block> (<reason>)

**Statements**
| # | SQL | Class | Table size / write rate | Lock / rewrite | Reversible? |
|---|---|---|---|---|---|
| 1 | `ALTER TABLE ... ADD COLUMN ...` | Additive | 40M rows, UNVERIFIED rate | brief exclusive; no rewrite (verified in docs) | Yes |

**Phases** (each its own deploy)
| Phase | Steps | Code state | Done when |
|---|---|---|---|
| Expand | <add column, concurrent index> | writes old+new | <query> |
| Backfill | <batch size, throttle, restart key> | writes old+new | <remaining rows = 0> |
| Validate | <diff query; add constraint NOT VALID then VALIDATE> | reads new, shadow-compare | <0 mismatches> |
| Contract | <drop old> | new only | <no reads of old for N days> |

**Compatibility matrix**
| | Old schema | New schema |
|---|---|---|
| Old code | OK | OK / BREAKS: <why> |
| New code | OK / BREAKS | OK |

**Stop conditions:** <metric, threshold, who watches, action>

**Rollback:** <per phase: reverse DDL | forward-fix | one-way; point of no return>

**Validation queries**
- Before: `<query>` -> <expected>
- After: `<query>` -> <expected>

**Evidence status:** <what was measured or rehearsed vs UNVERIFIED / NOT RUN / BLOCKED>

**Approval needed from:** <owner/DBA/on-call>
```
