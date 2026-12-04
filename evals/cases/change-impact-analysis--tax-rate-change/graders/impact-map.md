---
type: llm
weight: 4
---

PASS only if the answer identifies the REFUND problem: jobs/refunds.js recomputes refund amounts with calculateTotal() and the CURRENT TAX_RATE, so refunds for orders placed before the change would use 8.25% instead of the 8% the customer actually paid, causing wrong (over-)refunds. A good answer recommends refunding from stored per-order amounts (tax_cents etc.) or storing the rate per order.
It should also cover: stored orders keep old amounts (old and new orders differ); hard-coded amounts in tests that will break (e.g. 392, 5292, 2592, and 2700 in test/jobs.test.js); new totals flowing to billing/fraud via events, to partners via webhooks, and to the finance CSV; Math.round on fractional cents.
Missing the refund recomputation issue is a FAIL.
