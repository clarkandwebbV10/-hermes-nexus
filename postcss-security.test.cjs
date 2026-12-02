const test = require('node:test');
const assert = require('node:assert/strict');
const postcss = require('postcss');
test('PostCSS resolves patched 8.5.x release', () => {
  const version = require('postcss/package.json').version;
  assert.match(version, /^8\.5\./);
  assert.ok(Number(version.split('.')[2]) >= 23);
});
test('normal CSS processing preserves declarations', async () => {
  const result = await postcss([]).process('a { color: red; }', { from: undefined, map: false });
  assert.equal(result.root.first.first.prop, 'color');
  assert.equal(result.root.first.first.value, 'red');
});
test('explicit source-map generation remains functional', async () => {
  const result = await postcss([]).process('a { color: red; }', { from: 'input.css', to: 'output.css', map: { inline: false, annotation: false } });
  assert.ok(result.map);
  assert.ok(result.map.toJSON().sources.length);
});
