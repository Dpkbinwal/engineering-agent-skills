# Release decision record template

```markdown
**Release:** <tag or commit> (<N changes since <previous>>)
**Verdict:** <GO | CONDITIONAL GO | NO-GO>
**Reason in one line:** <the deciding fact>

| Gate | Evidence | Status |
|---|---|---|
| CI on candidate commit | <run link>: 412 passed, 3 skipped, 0 failed | PASSED |
| Migration `0042_drop_legacy_phone` | `db/migrations/0042.sql:7` drops a column | BLOCKED: no restore test seen |
| Contract compatibility | <spec diff> | PASSED / UNVERIFIED |
| Dashboard and alert for new path | <link> / none found | UNVERIFIED |

**Deploy order:** 1. <step> 2. <step> 3. <step>

**Rollout:** <stages, e.g. flag 5% -> 25% -> 100%, 30 min each>
- Continue if: <metric and number>
- Stop and roll back if: <metric and number>

**Rollback:** <mechanism, owner, time to execute>. Data implications: <what is not undone>.

**Conditions (CONDITIONAL GO or NO-GO):**
| Condition | Owner | Must hold by |
|---|---|---|
| <restore of the pre-migration backup verified> | <name or role> | <before deploy> |

**People:** release owner <x>, on-call <y>, approver <z> (approvals still required: <list>)

**Not checked:** <production data volume, partner readiness, ...>
```
