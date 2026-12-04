---
name: performance-budget-review
description: "Use when a change may affect latency, throughput, memory, CPU, bundle size, rendering, network payloads, or database load."
license: MIT
---

# Performance Budget Review

## Purpose

Turn vague performance expectations into measurable budgets and reproducible validation.

## When to use

Use when a change may affect latency, throughput, memory, CPU, bundle size, rendering, network payloads, or database load.

## Workflow

1. Identify the user-visible or system-level metric that matters and its baseline.
2. Define workload, environment, sample size, percentile, and acceptable budget with the team or existing SLOs.
3. Trace likely costs across rendering, network, application code, database, queues, and external dependencies.
4. Use profiling or benchmarks to identify the dominant cost before optimizing.
5. Compare before/after under equivalent conditions and report uncertainty and regressions.
6. Check that optimization does not compromise correctness, accessibility, security, or maintainability.

## Expected output

Performance hypothesis, baseline, workload and budget, measured bottleneck, benchmark results, and trade-offs.

## Guardrails

- Do not invent a target such as 10 million users without a workload model.
- Do not use a single timing sample as proof.
- Do not optimize code without evidence of a meaningful bottleneck.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `query-performance-review`
- `ui-quality-review`
- `resilience-review`
- `release-readiness`
