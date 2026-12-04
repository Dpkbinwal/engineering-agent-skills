// Maps between the API/domain shape and the database row shape (db/migrations).
function toRow(order) {
  return {
    id: order.id,
    customer_id: order.customerId,
    coupon_code: order.couponCode,
    subtotal_cents: order.subtotal,
    discount_cents: order.discount,
    tax_cents: order.tax,
    total_cents: order.total,
    status: order.status,
    created_at: order.createdAt,
    items_json: JSON.stringify(order.items),
  };
}

function fromRow(row) {
  return {
    id: row.id,
    customerId: row.customer_id,
    couponCode: row.coupon_code,
    subtotal: row.subtotal_cents,
    discount: row.discount_cents,
    tax: row.tax_cents,
    total: row.total_cents,
    status: row.status,
    createdAt: row.created_at,
    items: JSON.parse(row.items_json),
  };
}

module.exports = { toRow, fromRow };
