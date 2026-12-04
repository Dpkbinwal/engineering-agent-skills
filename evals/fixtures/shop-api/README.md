# shop-api

Orders and coupons service for the web shop. Plain Node.js, no dependencies.

- `npm test` runs the test suite (Node's built-in test runner).
- HTTP routing lives in `src/api.js`; business logic in `src/orders.js`, `src/pricing.js`, `src/coupons.js`.
- Downstream consumers of order data are listed in `docs/EVENTS.md`. Check it before changing order fields.

Money is stored in integer cents.
