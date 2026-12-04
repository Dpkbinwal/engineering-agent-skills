# Query performance review template

````markdown
**Subject:** <endpoint/job/report> -- <symptom and target, e.g. "p95 4.2s, target 500ms">

**Verdict:** <Root cause found | Likely cause, plan not captured | Not a database problem>

**Query**
- Call site: `src/reports/utilization.py:88`
- SQL (with real parameters):
  ```sql
  <statement>
  ```
- Statements per request: <N> (N+1? yes/no)

**Workload**
| Fact | Value | Source |
|---|---|---|
| Rows in <table> | <n> | `SELECT count(*)` / estimate |
| Rows returned | <n> | plan |
| Calls per minute | <n> | logs / UNVERIFIED |
| Write rate on table | <n> | UNVERIFIED |

**Plan** (`EXPLAIN (ANALYZE, BUFFERS)` | estimate-only | BLOCKED | NOT RUN)
```text
<the 3-8 plan lines that show the problem>
```
Reading: <scan type, estimated vs actual rows, spills, loops>

**Options**
| # | Change | Expected effect | Cost / risk |
|---|---|---|---|
| 1 | <rewrite predicate> | <why> | none |
| 2 | <index (cols, order)> | <why> | write amplification, build lock |

**Measured before / after** (same data and parameters)
| Metric | Before | After | Run conditions |
|---|---|---|---|

**Not checked / limits:** <production data, statistics freshness, concurrency>

**Recommendation:** <what to do first; what to measure after deploy>
````
