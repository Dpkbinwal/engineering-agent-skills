# Examples

Scenarios are deliberately different from the eval fixtures.

## Scenario: recipe search page

A recipe site's search page "feels slow". The product owner says: "We're launching in India and expect 10 million users, make it fast."

## Bad review

> Add Redis caching in front of the search endpoint and switch the list to virtual scrolling. I timed one request and it dropped from 900 ms to 300 ms, so this will scale to 10M users.

Why it fails:
- "10M users" was never turned into a workload.
- One timing on a developer machine says nothing about p95.
- Caching and virtualisation were chosen before finding where the time goes.
- "Will scale" is a prediction with no evidence.

## Good review

> **Goal as measurable (ASSUMED, owner: product):** 200k DAU, peak 150 searches/s, p95 under 400 ms, p99 under 1 s; results page LCP under 2.5 s on mid-range Android over 4G. 10M is not used until someone supplies a growth plan.
>
> **Baseline** (`k6 run search.js`, staging with the 1.2M-recipe snapshot, 3 min after 30 s warm-up, 3 runs): p95 1.9 s, p99 3.4 s at 150 req/s. Response size 620 KB. LCP 4.1 s (Lighthouse, throttled).
>
> **Dominant cost** (trace): 71% of request time is a per-result query for the author name (`search/service.py:57`, 24 queries per page); 18% is serialising the full recipe body when the list needs only title and thumbnail.
>
> **Change:** join authors in one query; return a list-only shape with 24 fields removed.
>
> | Metric | Budget | Baseline | After | Status |
> |---|---|---|---|---|
> | p95 at 150 req/s | 400 ms | 1.9 s | 310 ms | PASSED |
> | p99 | 1 s | 3.4 s | 780 ms | PASSED |
> | Response size | 150 KB | 620 KB | 88 KB | PASSED |
> | LCP (lab, throttled) | 2.5 s | 4.1 s | 2.3 s | PASSED |
> | Production | n/a | n/a | not measured | UNVERIFIED |
>
> No cache was added: the measured bottleneck was query count, and a cache would add staleness for no further budget gain. Proposed guard: CI k6 threshold on p95 with 15% tolerance (run-to-run spread was about 8%).

Why it works: it refused the vague goal, recorded assumptions with an owner, measured a reproducible baseline, optimised the profiled bottleneck, and compared every number to a budget while marking production as unverified.
