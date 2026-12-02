const test = require('node:test');
const assert = require('node:assert/strict');
const lock = require('./package-lock.json');
const {SourceMapConsumer, SourceMapGenerator} = require('source-map-js');
test('source-map-js locked and installed at patched version', () => {
  assert.equal(lock.packages['node_modules/source-map-js'].version, '1.2.2');
  assert.equal(require('source-map-js/package.json').version, '1.2.2');
});
test('ordinary generated source map resolves original position', () => {
  const gen = new SourceMapGenerator({file:'out.js'});
  gen.addMapping({generated:{line:1,column:0}, original:{line:3,column:2},source:'input.js'});
  const consumer = new SourceMapConsumer(gen.toJSON());
  assert.deepEqual(consumer.originalPositionFor({line:1,column:0}), {source:'input.js',line:3,column:2,name:null});
});
test('ordinary indexed source map resolves section position', () => {
  const map = {version:3,sections:[{offset:{line:0,column:0},map:{version:3,sources:['input.js'],names:[],mappings:'AAAA'}}]};
  const consumer = new SourceMapConsumer(map);
  assert.equal(consumer.originalPositionFor({line:1,column:1}).source, 'input.js');
});
