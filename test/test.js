const test = require('node:test');
const assert = require('node:assert/strict');
const { greet } = require('../index');

test('greet returns personalized message', () => {
  assert.strictEqual(greet('Venkat'), 'Hello, Venkat!');
});

test('greet returns default message when no name provided', () => {
  assert.strictEqual(greet(), 'Hello, world!');
});
