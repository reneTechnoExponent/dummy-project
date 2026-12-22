const test = require('node:test');
const assert = require('node:assert');
const { Cart } = require('../src/cart');

test('adds items and computes subtotal', () => {
  const c = new Cart();
  c.add('a', 10, 2);
  c.add('b', 5);
  assert.strictEqual(c.subtotal(), 25);
});

test('applies 10% discount', () => {
  const c = new Cart();
  c.add('a', 100);
  assert.strictEqual(c.total(10), 90);
});

test('empty cart has total 0', () => {
  const c = new Cart();
  assert.strictEqual(c.total(), 0);
});

test('0% discount returns the exact subtotal', () => {
  const c = new Cart();
  c.add('a', 10, 2);
  c.add('b', 5);
  assert.strictEqual(c.total(0), c.subtotal());
});
