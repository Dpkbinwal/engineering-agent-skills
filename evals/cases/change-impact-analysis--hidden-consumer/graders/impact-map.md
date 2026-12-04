---
type: llm
weight: 4
---

PASS only if the answer finds ALL of these, citing file paths:
1. Partner webhooks: src/webhooks.js sends toResponse(order) (src/serialize.js) to external partners (marketplace-eu, acme-erp), so removing `discount` silently changes partner payloads that this repo cannot see or update.
2. Mobile: clients/mobile-sdk/orders.generated.ts is generated from openapi.json, declares `discount` and says it is shown on the order summary screen; openapi.json lists `discount` as required. Shipped app builds keep the old type.
3. In-repo: the API test asserting response keys.
It must treat the change as breaking for external consumers despite the web frontend not using the field, recommend a compatible path (deprecate in openapi.json, coordinate with partners and mobile, remove later), and state what it could not verify (partner and app code are not in the repo).
Missing the partner webhooks is a FAIL. Calling the removal safe is a FAIL.
