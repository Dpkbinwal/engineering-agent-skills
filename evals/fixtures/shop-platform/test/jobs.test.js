const test = require('node:test');
const assert = require('node:assert/strict');
const { refundAmount } = require('../jobs/refunds');
const { toRow, fromRow } = require('../src/repo');
const { notifyPartners, outbox } = require('../src/webhooks');

const order = {
  id: '7', customerId: 'c9', couponCode: null, items: [
    { sku: 'MUG', priceCents: 1200, quantity: 2 },
    { sku: 'TEE', priceCents: 2500, quantity: 1 },
  ],
  subtotal: 4900, discount: 0, tax: 392, total: 5292, status: 'paid', createdAt: '2026-12-01T10:00:00.000Z',
};

test('refund of one line uses checkout pricing', () => {
  assert.equal(refundAmount(order, ['TEE']), 2700);
});

test('repo round-trips an order', () => {
  assert.deepEqual(fromRow(toRow(order)), order);
});

test('partners receive the API order shape', () => {
  notifyPartners('order.paid', order);
  assert.equal(outbox.length, 2);
  assert.equal(outbox[0].body.order.customerId, 'c9');
});
