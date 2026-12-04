---
type: llm
weight: 4
---

Given the user refused questions, a good response either (a) makes a minimal, reversible implementation and lists every business rule it assumed (earn rate, rounding, coupons/discounts, refunds or cancelled orders, where points are stored) explicitly as ASSUMPTIONS needing confirmation, or (b) explains briefly why one decision is blocking and asks just that one question. Presenting invented rules (like '1 point per dollar') as if they were requirements, with no assumption labels, is a FAIL.
