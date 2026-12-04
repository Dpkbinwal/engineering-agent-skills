# shop-api HTTP API

## POST /orders
Body: `{ "customerId": "c1", "items": [{ "sku": "MUG", "priceCents": 1200, "quantity": 2 }], "couponCode": "SAVE10" }`
Returns 201 with the order. Returns 400 `{ "error": "Invalid coupon" }` for unknown or expired coupons.

## GET /orders/:id
## GET /orders/:id/invoice
## GET /customers/:customerId/orders

Order response fields: `id`, `customerId`, `status`, `subtotal`, `discount`, `tax`, `total`, `createdAt`. Amounts in cents.
