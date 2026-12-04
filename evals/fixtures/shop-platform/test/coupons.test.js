const test = require('node:test');
const assert = require('node:assert/strict');
const { findCoupon, isCouponValid } = require('../src/coupons');

const MID_DECEMBER = new Date(2026, 11, 15);

test('finds a known coupon', () => {
  assert.equal(findCoupon('SAVE10').value, 10);
});

test('unknown coupon is null', () => {
  assert.equal(findCoupon('NOPE'), null);
});

test('coupon before expiry is valid', () => {
  assert.equal(isCouponValid(findCoupon('SAVE10'), MID_DECEMBER), true);
});

test('expired coupon is invalid', () => {
  assert.equal(isCouponValid(findCoupon('OLD5'), MID_DECEMBER), false);
});

test('missing coupon is invalid', () => {
  assert.equal(isCouponValid(null, MID_DECEMBER), false);
});
