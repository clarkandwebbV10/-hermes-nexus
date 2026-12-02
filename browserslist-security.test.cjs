const test = require('node:test');
const assert = require('node:assert/strict');
const browserslist = require('browserslist');
const lock = require('./package-lock.json');
test('browserslist resolves the patched release', () => {
  assert.equal(lock.packages['node_modules/browserslist'].version, '4.29.6');
  assert.equal(require('browserslist/package.json').version, '4.29.6');
});
test('normal explicit browser query remains compatible', () => {
  assert.deepEqual(browserslist('chrome 120'), ['chrome 120']);
});
test('ordinary custom stats remain supported', () => {
  const result = browserslist('> 1% in my stats', { stats: { chrome: { '120': 50 } } });
  assert.ok(result.includes('chrome 120'));
});
