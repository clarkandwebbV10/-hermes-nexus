const test = require('node:test');
const assert = require('node:assert/strict');
const { z } = require('zod');
test('patched Zod version', () => assert.equal(require('zod/package.json').version, '4.6.6'));
test('ordinary object validation', () => assert.deepEqual(z.object({name:z.string(), enabled:z.boolean()}).parse({name:'demo',enabled:true}), {name:'demo',enabled:true}));
test('bounded array validation retains success and failure semantics', () => { const schema=z.array(z.number()).max(3); assert.equal(schema.safeParse([1,2]).success,true); assert.equal(schema.safeParse(['bad']).success,false); assert.equal(schema.safeParse([1,2,3,4]).success,false); });
