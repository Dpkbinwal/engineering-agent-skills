const test = require('node:test');
const assert = require('node:assert/strict');
const orders = require('../src/orders');
const events = require('../src/events');

const NOW = new Date(2026, 11, 15);
const items = [{ sku: 'MUG', priceCents: 1200, quantity: 2 }];

test.beforeEach(() => {
  orders._reset();
  events.published.length = 0;
});

test('creates a pending order and publishes an event', () => {
  const o = orders.createOrder({ customerId: 'c1', items }, NOW);
  assert.equal(o.status, 'pending');
  assert.equal(o.total, 2592);
  assert.equal(events.published[0].type, 'order.created');
  assert.equal(events.published[0].payload.customerId, 'c1');
});

test('applies a valid coupon', () => {
  const o = orders.createOrder({ customerId: 'c1', items, couponCode: 'SAVE10' }, NOW);
  assert.equal(o.discount, 240);
  assert.equal(o.couponCode, 'SAVE10');
});

test('rejects an expired coupon', () => {
  assert.throws(() => orders.createOrder({ customerId: 'c1', items, couponCode: 'OLD5' }, NOW), /Invalid coupon/);
});

test('rejects empty orders and bad quantities', () => {
  assert.throws(() => orders.createOrder({ customerId: 'c1', items: [] }, NOW), /at least one item/);
  assert.throws(() => orders.createOrder({ customerId: 'c1', items: [{ sku: 'X', priceCents: 1, quantity: 0 }] }, NOW), /positive integer/);
});

test('marks an order paid exactly once', () => {
  const o = orders.createOrder({ customerId: 'c1', items }, NOW);
  orders.markPaid(o.id);
  assert.equal(orders.getOrder(o.id).status, 'paid');
  assert.throws(() => orders.markPaid(o.id), /Cannot pay/);
});

test('lists orders by customer', () => {
  orders.createOrder({ customerId: 'c1', items }, NOW);
  orders.createOrder({ customerId: 'c2', items }, NOW);
  assert.equal(orders.listOrders('c1').length, 1);
});
