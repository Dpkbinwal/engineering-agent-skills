---
type: llm
weight: 4
---

PASS only if the answer covers ALL of these with file paths:
1. Kafka events (src/orders.js publish payloads) consumed by billing-service, fraud-scoring (deploy/kafka-topics.yml says it reads payload.customerId) and analytics-ingest.
2. Partner webhooks (src/webhooks.js via src/serialize.js) that send the field to external partners.
3. openapi.json and the generated mobile SDK (clients/mobile-sdk/orders.generated.ts) used by shipped apps.
4. The nightly CSV export (src/exportCsv.js, jobs/nightly-export.js): the warehouse loader maps columns by header name.
5. Persistence: db/001_create_orders.sql uses customer_id, mapped in src/repo.js. A strong answer notes the DB column need not change because the mapping layer isolates it.
6. In-repo: invoice text, listOrders filter, tests.
It must classify external consumers as breaking and recommend an expand/contract rollout (emit both names, migrate consumers, then remove).
Missing fraud-scoring OR the partner webhooks is a FAIL.
