// Processes refund requests for paid orders (runs every 15 minutes).
// The refund amount is recomputed from the order's items and coupon so that
// partial-item refunds use the same pricing rules as checkout.
const { calculateTotal } = require('../src/pricing');
const { findCoupon } = require('../src/coupons');

function refundAmount(order, skusToRefund) {
  const items = order.items.filter((i) => skusToRefund.includes(i.sku));
  const coupon = order.couponCode ? findCoupon(order.couponCode) : null;
  return calculateTotal(items, coupon).total;
}

module.exports = { refundAmount };
