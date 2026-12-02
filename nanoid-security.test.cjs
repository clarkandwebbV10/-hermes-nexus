const test = require('node:test');
const assert = require('node:assert/strict');
const lock = require('./package-lock.json');
const { nanoid, customAlphabet } = require('nanoid');
test('nanoid resolves patched 3.x release', () => {
  assert.equal(lock.packages['node_modules/nanoid'].version, '3.3.18');
  assert.equal(require('nanoid/package.json').version, '3.3.18');
});
test('ordinary secure identifiers preserve length and alphabet', () => {
  assert.match(nanoid(21), /^[A-Za-z0-9_-]{21}$/);
  assert.match(customAlphabet('abc', 10)(), /^[abc]{10}$/);
});
test('PostCSS ordinary processing remains compatible', async () => {
  const postcss = require('postcss');
  const result = await postcss([]).process('a { color: red; }', { from: undefined });
  assert.equal(result.css, 'a { color: red; }');
});
