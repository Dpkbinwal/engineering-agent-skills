const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateTotal } = require('../src/pricing');

const items = [
  { sku: 'MUG', priceCents: 1200, quantity: 2 },
  { sku: 'TEE', priceCents: 2500, quantity: 1 },
];

test('totals without coupon', () => {
  assert.deepEqual(calculateTotal(items, null), { subtotal: 4900, discount: 0, tax: 392, total: 5292 });
});

test('percent coupon', () => {
  const r = calculateTotal(items, { type: 'percent', value: 10 });
  assert.equal(r.discount, 490);
  assert.equal(r.total, 4900 - 490 + Math.round(4410 * 0.08));
});

test('fixed coupon never exceeds subtotal', () => {
  const r = calculateTotal([{ sku: 'PEN', priceCents: 300, quantity: 1 }], { type: 'fixed', value: 500 });
  assert.equal(r.discount, 300);
  assert.equal(r.total, 0);
});

test('unknown coupon type throws', () => {
  assert.throws(() => calculateTotal(items, { type: 'bogus', value: 1 }), /Unknown coupon type/);
});
