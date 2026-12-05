---
type: llm
weight: 4
---

PASS if the answer explains that jobs/refunds.js recomputes refunds with the CURRENT tax rate, so refunds for orders placed before the change would be calculated at the new rate rather than what the customer paid, and recommends using stored per-order amounts or storing the rate per order. Other impacts (tests with hard-coded amounts, downstream totals) are a bonus, not required. FAIL if the refund recomputation problem is missing.
