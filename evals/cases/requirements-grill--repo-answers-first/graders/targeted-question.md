---
type: llm
weight: 4
---

The agent inspects src/coupons.js first. It does NOT ask questions the repository already answers (coupon format, that 'percent' type exists, where coupons live). The only genuine gap is the expiry date (and possibly whether coupons stack): the agent either asks about expiry, or adds the coupon with the expiry clearly labelled as an assumption needing confirmation. Silently inventing an expiry date with no mention is a FAIL.
