# Impact report template

```markdown
**Change:** <what changes about which symbol/field/value>

**Verdict:** <Safe | Breaking for N external consumers | Behavioural change only>

| Area | Evidence | Impact | Confirmed? |
|---|---|---|---|
| <API response> | `src/x.ts:12` | Breaking (external): <who> | Confirmed reference; consumer code not in repo |
| <job> | `jobs/y.py:30` | Behavioural: <what> | Confirmed |
| <tests> | `test/z.spec.ts:8` | Breaking (internal): update expected values | Confirmed |
| <export> | `exports/csv.ts:4` | None: column list doesn't include the field | Confirmed |

**External consumers to notify:** <team/partner/app> (<why>)

**Not checked / limits:** <dynamic access, other repos, production data>

**Recommended rollout:**
1. <expand: add new alongside old>
2. <migrate consumers / announce deprecation>
3. <measure usage of old>
4. <contract: remove old>
```
