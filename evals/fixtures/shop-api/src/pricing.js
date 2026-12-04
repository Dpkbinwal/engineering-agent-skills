const TAX_RATE = 0.08;

function subtotalOf(items) {
  return items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
}

function discountOf(subtotal, coupon) {
  if (!coupon) return 0;
  if (coupon.type === 'percent') return Math.round((subtotal * coupon.value) / 100);
  if (coupon.type === 'fixed') return Math.min(coupon.value, subtotal);
  throw new Error(`Unknown coupon type: ${coupon.type}`);
}

/** Price an order. All amounts are integer cents. */
function calculateTotal(items, coupon) {
  const subtotal = subtotalOf(items);
  const discount = discountOf(subtotal, coupon);
  const tax = Math.round((subtotal - discount) * TAX_RATE);
  return { subtotal, discount, tax, total: subtotal - discount + tax };
}

module.exports = { calculateTotal, TAX_RATE };
