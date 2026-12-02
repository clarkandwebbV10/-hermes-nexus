const test = require('node:test');
const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const req = createRequire(require.resolve('miniflare'));
test('Miniflare resolves patched sharp', () => {
  const sharp = req('sharp');
  assert.equal(sharp.versions.sharp, '0.35.5');
});
test('sharp native PNG round trip', async () => {
  const sharp = req('sharp');
  const png = await sharp({create:{width:2,height:3,channels:3,background:{r:20,g:40,b:60}}}).png().toBuffer();
  const meta = await sharp(png).metadata();
  assert.equal(meta.width,2); assert.equal(meta.height,3); assert.equal(meta.format,'png');
});
test('sharp native SVG decode with trusted fixture', async () => {
  const sharp = req('sharp');
  const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="2" height="3"><rect width="2" height="3" fill="blue"/></svg>');
  const {info} = await sharp(svg).png().toBuffer({resolveWithObject:true});
  assert.equal(info.width,2); assert.equal(info.height,3); assert.equal(info.format,'png');
  assert.ok(sharp.versions.vips);
});
