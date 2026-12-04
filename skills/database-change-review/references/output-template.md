# Database change review template

```markdown
**Change (storage terms):** <DDL or schema diff; engine and version if known>

**Verdict:** <Approve | Approve with changes | Block> (<one-line reason>)

**Readers and writers**
| Path | Evidence | Reads/Writes | Affected by change? |
|---|---|---|---|
| <API handler> | `src/bookings.py:44` | Writes | Yes: new required column |
| <nightly job> | `jobs/sync.sql:9` | Reads | No |

**Invariants**
| Rule | Enforced by | Gap | Recommendation |
|---|---|---|---|
| <invoice number unique per tenant> | App check only | Race under concurrent inserts | `UNIQUE (tenant_id, number)` |

**Existing data**
- Check: `<query>` -> <result, or NOT RUN / BLOCKED and why>
- Nulls, duplicates, orphans, out-of-range values expected: <...>

**Concurrency and transactions**
| Path | Boundary / isolation | Race | Fix |
|---|---|---|---|

**Types, defaults, indexes, deletes:** <findings; ORM-side vs DB-side defaults; FK indexes; delete behaviour>

**Generated SQL reviewed:** <command and output excerpt, or "model only: UNVERIFIED">

**Not checked / limits:** <production size, replicas, other writers, engines not tested>

**Required changes before merge:**
1. <...>
```
