const test = require('node:test');
const assert = require('node:assert/strict');
const lock = require('./package-lock.json');
const { minimatch } = require('minimatch');
test('brace-expansion lock pins patched version', () => {
  assert.equal(lock.packages['node_modules/brace-expansion'].version, '5.0.12');
  assert.equal(require('./node_modules/brace-expansion/package.json').version, '5.0.12');
});
test('minimatch normal brace matching remains compatible', () => {
  assert.equal(minimatch('src/a.js', 'src/{a,b}.js'), true);
  assert.equal(minimatch('src/c.js', 'src/{a,b}.js'), false);
});
test('minimatch normal numeric ranges remain compatible', () => {
  assert.equal(minimatch('file2.txt', 'file{1..3}.txt'), true);
  assert.equal(minimatch('file4.txt', 'file{1..3}.txt'), false);
});
