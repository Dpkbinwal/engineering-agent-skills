# Search recipe

Run each step and record hits as file:line. Adapt the commands to the tools available (Grep or Glob tools, `rg`, `git grep`).

| # | Look for | How |
|---|---|---|
| 1 | Exact name, all casings | `invoiceNumber`, `invoice_number`, `InvoiceNumber`, `INVOICE_NUMBER`, `invoice-number` |
| 2 | Shared shapes | serializers, DTOs, `toJSON`, `toResponse`, view models. Then **search for their callers** |
| 3 | Outbound payloads | webhooks, event publishers (`publish`, `emit`, `send`), message schemas |
| 4 | Jobs and schedulers | `jobs/`, `workers/`, `cron`, queue consumers. Look for anything that **recomputes** using the changed value |
| 5 | Exports and reports | CSV/Excel exports, warehouse loaders, analytics SQL, dashboards checked into the repo |
| 6 | Specs and generated code | `openapi.*`, `swagger.*`, `*.graphql`, `*.proto`, `*generated*`, `clients/`, `sdk/` |
| 7 | Infrastructure | topic/queue consumer lists, `deploy/`, `k8s/`, `terraform/`, feature-flag files |
| 8 | Persistence | migrations, `*.sql`, ORM models and mappers, seed data. Is old data stored with the old meaning? |
| 9 | Tests and fixtures | hard-coded values, snapshots, factories |
| 10 | Docs | API docs, READMEs, ADRs that publish the contract |

## Then ask, for every hit

- Who calls this? Go one more level out.
- Can that consumer be changed in the same deploy? If not, it's breaking.
- Does it read historical data, or recompute it?
- Did I see the consumer's code (confirmed), or only a mention of it (unverified)?
