import assert from 'node:assert/strict';
import test from 'node:test';
import { add, subtract } from './index.js';

test('add returns the sum of two numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('subtract returns the difference of two numbers', () => {
  assert.equal(subtract(5, 2), 3);
});
