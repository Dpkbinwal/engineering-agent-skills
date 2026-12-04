CREATE TABLE orders (
  id             TEXT PRIMARY KEY,
  customer_id    TEXT NOT NULL,
  coupon_code    TEXT,
  subtotal_cents INTEGER NOT NULL,
  discount_cents INTEGER NOT NULL DEFAULT 0,
  tax_cents      INTEGER NOT NULL,
  total_cents    INTEGER NOT NULL,
  status         TEXT NOT NULL,
  created_at     TEXT NOT NULL,
  items_json     TEXT NOT NULL
);

CREATE INDEX idx_orders_customer ON orders (customer_id, created_at);
