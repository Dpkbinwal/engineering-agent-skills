# Order data consumers

| Consumer | How it reads order data | Fields it depends on | Owner |
|---|---|---|---|
| billing-service | Kafka `order.created`, `order.paid` | `orderId`, `customerId`, `total` | Billing team |
| mobile app (v4.x) | `GET /orders/:id`, `GET /customers/:id/orders` | all response fields | Mobile team |
| finance warehouse | nightly CSV from `src/exportCsv.js` | column names are the warehouse schema | Data team |
| support tool | `GET /orders/:id/invoice` | invoice text | Support |

Mobile app versions cannot be force-updated; older versions stay in use for months.
