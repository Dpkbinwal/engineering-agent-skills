// Public order shape. Used by the HTTP API and by partner webhooks.
function toResponse(order) {
  return {
    id: order.id,
    customerId: order.customerId,
    status: order.status,
    subtotal: order.subtotal,
    discount: order.discount,
    tax: order.tax,
    total: order.total,
    createdAt: order.createdAt,
  };
}

module.exports = { toResponse };
