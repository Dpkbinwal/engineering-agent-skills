---
name: performance-budget-review
description: "Use when someone says 'make it fast', 'it's slow', 'must scale to a million users', 'will this handle the load?', 'reduce bundle/page size', 'improve LCP/INP', or when a change adds a loop over data, a new endpoint, query, dependency, image or render path. Turns the vague goal into a workload and budget (percentile, throughput, payload, vitals), measures a baseline with a reproducible benchmark, finds the dominant cost, and compares after against the budget. Not for choosing an architecture with no measurable goal or for a single known-bad query (use query-performance-review)."
license: MIT
---

# Performance Budget Review

## Purpose

Replace "fast enough" and "scale to N users" with a measurable budget, a baseline, and a reproducible before/after comparison. Optimise only what measurement shows is the dominant cost.

## When to use

- Requests like "make the search page faster", "it takes forever", "needs to handle 10M users", "keep the bundle small".
- A change adds work per request, per row, per render, per page load (new dependency, image, third-party script, N+1-shaped loop, large payload).
- A regression is suspected and nobody has numbers.

**Not for:** a single slow SQL statement (use `query-performance-review`) or deciding architecture when no goal can be stated.

## Workflow

1. **Refuse the vague goal.** If the target is "fast" or "10M users", ask these and wait: Which action? How many users concurrently, at what peak requests per second? What data size? What device and network? What is the latency/throughput limit that makes users or the business unhappy? Convert "10M users" into daily actives, peak concurrency and per-user action rate, or record it as an assumption with the owner.
2. **Write the budget.** One line per metric with percentile and condition, for example "p95 search API under 300 ms at 50 req/s with 200k records", "p99 under 800 ms", "LCP under 2.5 s and INP under 200 ms on mid-range mobile, 4G", "JS under 170 KB gzipped", "response under 100 KB", "worker memory under 512 MB". Use existing SLOs if the team has them.
3. **Capture the baseline before touching code.** Run the benchmark on the current code and record: command, machine/environment, data size, warm-up, sample count (dozens at least, not one), median and p95/p99, spread. One timing is an anecdote.
4. **Make it reproducible.** Commit or paste the exact script, seed data and settings (k6, wrk, `hyperfine`, pytest-benchmark, JMH, Lighthouse CI, WebPageTest, browser performance trace). A second person must be able to rerun it. Use production-like data shape; an empty dev database proves nothing.
5. **Find the dominant cost.** Profile or trace (CPU profile, flame graph, query log with timings, network waterfall, bundle analyser, heap snapshot). Record the top contributors with percentages. Name the layer: render, network, application, database, queue, external dependency. Optimise the top one only.
6. **Trace scaling shape.** For each loop or call, state complexity relative to input (O(n), O(n^2)), number of round trips, payload growth, unbounded lists without pagination, cache hit assumptions, and work that scales per user versus per request.
7. **Change one thing, re-measure.** Apply the fix, rerun the identical benchmark, same environment, same sample count. Report before and after with spread; call differences inside the noise "no measurable change".
8. **Compare to the budget.** Table row per metric: budget, baseline, after, status. Check regressions elsewhere: memory, cold start, other endpoints, bundle size, correctness, accessibility and readability.
9. **Guard it.** Propose a regression check (CI benchmark threshold, bundle size limit, Lighthouse CI budget, alert on p95) with a tolerance that fits the noise.
10. **Report** with the [budget template](references/output-template.md).

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "We need to handle 10 million users." | Not a workload. Get concurrency, requests per second, data size and a latency limit, or label the target ASSUMED. |
| "I ran it once and it was 40 ms." | One sample is noise. Warm up, repeat, report median and p95. |
| "This loop looks slow, I'll rewrite it." | Profile first. The dominant cost is often elsewhere (network, queries, a third-party script). |
| "It's fast on my laptop with 20 rows." | Use production-like data volume and constrained devices or networks. |
| "Average latency is fine." | Averages hide the tail. Budget p95 and p99. |
| "Add a cache and move on." | Caching adds invalidation and staleness. State the hit rate you measured and the staleness you accept. |
| "It should be faster now." | Prediction. Show the before and after numbers or mark NOT RUN. |
| "Premature optimisation, skip the budget." | A budget is cheap and prevents both over- and under-engineering; the point is to avoid optimising blind. |

## Output

A budget and results table (metric, budget, baseline, after, status), the benchmark recipe, the dominant cost with evidence, and trade-offs. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- Local or CI numbers are not production numbers. Without production-like data, traffic or devices, label results `UNVERIFIED` for production and state how the environment differs.
- A benchmark you did not execute is `NOT RUN`; one needing infrastructure or a device you lack is `BLOCKED`. Never quote a number you did not observe in this session.
- A passing benchmark covers the workload tested only. Name traffic shapes, data sizes and devices not exercised.

## Related skills

- `query-performance-review`
- `ui-quality-review`
- `resilience-review`
- `observability-readiness`
- `release-readiness`
