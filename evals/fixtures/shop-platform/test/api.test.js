const test = require('node:test');
const assert = require('node:assert/strict');
const { handle } = require('../src/api');
const orders = require('../src/orders');
const { toCsv } = require('../src/exportCsv');

const NOW = new Date(2026, 11, 15);
const body = { customerId: 'c1', items: [{ sku: 'MUG', priceCents: 1200, quantity: 2 }] };

test.beforeEach(() => orders._reset());

test('POST /orders returns 201 with response shape', () => {
  const r = handle('POST', '/orders', body, NOW);
  assert.equal(r.status, 201);
  assert.deepEqual(Object.keys(r.body), ['id', 'customerId', 'status', 'subtotal', 'discount', 'tax', 'total', 'createdAt']);
});

test('invalid coupon returns 400', () => {
  const r = handle('POST', '/orders', { ...body, couponCode: 'NOPE' }, NOW);
  assert.equal(r.status, 400);
  assert.equal(r.body.error, 'Invalid coupon');
});

test('GET order, invoice and customer list', () => {
  const { body: created } = handle('POST', '/orders', body, NOW);
  assert.equal(handle('GET', `/orders/${created.id}`).body.total, 2592);
  assert.match(handle('GET', `/orders/${created.id}/invoice`).body, /Customer: c1/);
  assert.equal(handle('GET', '/customers/c1/orders').body.length, 1);
  assert.equal(handle('GET', '/orders/999').status, 404);
});

test('CSV export header is the warehouse schema', () => {
  handle('POST', '/orders', body, NOW);
  const csv = toCsv(orders.listOrders('c1'));
  assert.equal(csv.split('\n')[0], 'id,customerId,subtotal,discount,tax,total,status,createdAt');
});
