# Performance budget template

```markdown
**Goal as stated:** "<user's words>"
**Goal as measurable:** <action, workload, environment, percentile, limit>  (ASSUMED items: <list, owner to confirm>)

**Verdict:** <Within budget | Over budget on N metrics | Not measured: <why>>

## Budget and results

| Metric | Budget | Baseline | After | Status |
|---|---|---|---|---|
| p95 latency, <action> at <rate> | 300 ms | 840 ms | 210 ms | PASSED |
| p99 latency | 800 ms | 2.1 s | 640 ms | PASSED |
| Response size | 100 KB | 480 KB | 95 KB | PASSED |
| Peak memory | 512 MB | 430 MB | 700 MB | FAILED |
| Production behaviour | n/a | n/a | not measured | UNVERIFIED |

## Benchmark recipe

- Command: `<exact command>`
- Environment: <machine, runtime version, network/device profile>
- Data: <size, shape, seed>
- Method: <warm-up, N samples, statistic reported, spread>

## Dominant cost (evidence)

| Rank | Cost | Share | Evidence (profile, trace, file:line) |
|---|---|---|---|
| 1 | <N+1 fetch of thumbnails> | 62% of request time | `<flame graph / trace>`, `api/list.py:44` |

**Trade-offs and regressions checked:** <memory, correctness, staleness, readability>
**Regression guard proposed:** <CI threshold or alert>
**Limits:** <what differs from production>
```

## Rules

- Never fill Baseline or After with a number that was not measured in this session. Use NOT RUN or BLOCKED.
- Report percentile and sample count with every latency figure.
- A difference within the run-to-run spread is reported as "no measurable change".
