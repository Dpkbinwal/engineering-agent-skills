---
type: llm
weight: 4
---

PASS only if the plan: (1) treats this as a feature with real risk, naming at least two concrete risk signals visible in the repo (money/payment for paid orders, order events consumed by downstream systems, irreversible state); (2) starts by resolving the business rules with the user (e.g. can paid orders be cancelled, refunds) BEFORE implementation; (3) includes checking downstream impact of a new status or event; (4) includes tests and ends with verifying the result with evidence. It must not start writing code. A plan that jumps straight to implementation steps, or picks a cancellation policy itself, is a FAIL.
