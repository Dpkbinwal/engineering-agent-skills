const { calculateTotal } = require('./pricing');
const { findCoupon, isCouponValid } = require('./coupons');
const events = require('./events');

const orders = new Map();
let nextId = 1;

function validateItems(items) {
  if (!Array.isArray(items) || items.length === 0) throw new Error('Order must contain at least one item');
  for (const item of items) {
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) throw new Error('Quantity must be a positive integer');
    if (!Number.isInteger(item.priceCents) || item.priceCents < 0) throw new Error('Price must be integer cents');
  }
}

function createOrder({ customerId, items, couponCode }, now = new Date()) {
  if (!customerId) throw new Error('customerId is required');
  validateItems(items);
  let coupon = null;
  if (couponCode) {
    coupon = findCoupon(couponCode);
    if (!isCouponValid(coupon, now)) throw new Error('Invalid coupon');
  }
  const totals = calculateTotal(items, coupon);
  const order = {
    id: String(nextId++),
    customerId,
    items,
    couponCode: coupon ? coupon.code : null,
    ...totals,
    status: 'pending',
    createdAt: now.toISOString(),
  };
  orders.set(order.id, order);
  events.publish('order.created', { orderId: order.id, customerId, total: order.total });
  return order;
}

function getOrder(id) {
  return orders.get(id) || null;
}

function listOrders(customerId) {
  return [...orders.values()].filter((o) => o.customerId === customerId);
}

function markPaid(id) {
  const order = orders.get(id);
  if (!order) throw new Error('Order not found');
  if (order.status !== 'pending') throw new Error(`Cannot pay order in status ${order.status}`);
  order.status = 'paid';
  events.publish('order.paid', { orderId: order.id, customerId: order.customerId, total: order.total });
  return order;
}

function _reset() {
  orders.clear();
  nextId = 1;
}

module.exports = { createOrder, getOrder, listOrders, markPaid, _reset };
