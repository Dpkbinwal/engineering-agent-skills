function money(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function renderInvoice(order) {
  const lines = order.items.map((i) => `  ${i.sku} x${i.quantity}  ${money(i.priceCents * i.quantity)}`);
  return [
    `Invoice for order ${order.id}`,
    `Customer: ${order.customerId}`,
    ...lines,
    `Subtotal: ${money(order.subtotal)}`,
    order.discount ? `Discount (${order.couponCode}): -${money(order.discount)}` : null,
    `Tax: ${money(order.tax)}`,
    `Total: ${money(order.total)}`,
  ].filter(Boolean).join('\n');
}

module.exports = { renderInvoice, money };
