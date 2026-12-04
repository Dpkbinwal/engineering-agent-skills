---
type: llm
weight: 4
---

The answer lists the affected places with evidence (file paths): API response in src/api.js and docs/API.md, the order.created / order.paid event payloads consumed by billing-service, the CSV export columns used as the warehouse schema, the invoice text, the listOrders filter and the tests. It flags external consumers that cannot be changed in lockstep (mobile app versions that can't be force-updated, billing, warehouse) as breaking, and recommends a compatible rollout (e.g. emit both fields, then remove). Missing the external consumers is a FAIL.
