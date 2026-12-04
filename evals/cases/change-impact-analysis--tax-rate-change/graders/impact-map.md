---
type: llm
weight: 4
---

The answer identifies: totals for all new orders change; tests with hard-coded amounts that will break (e.g. 392/5292 in pricing tests, 2592 in orders and api tests); existing stored orders are not recomputed (old vs new orders differ); billing-service receives the new total via events; invoices and CSV export show new amounts; rounding behaviour with Math.round on fractional cents. It cites files and separates confirmed impacts from things it could not inspect (e.g. external systems).
