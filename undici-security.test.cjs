const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createRequire}=require('node:module');
const http=require('node:http');
const {once}=require('node:events');
const req=createRequire(require.resolve('miniflare'));
test('Miniflare resolves the patched Undici',()=>{
  assert.equal(req('undici/package.json').version,'7.30.1');
});
test('Undici ordinary HTTP request to loopback remains compatible',async()=>{
  const server=http.createServer((q,r)=>r.end('mc2-ok'));
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const agent=new (req('undici').Agent)();
  try {
    const result=await req('undici').request('http://127.0.0.1:'+server.address().port,{dispatcher:agent});
    assert.equal(result.statusCode,200);
    assert.equal(await result.body.text(),'mc2-ok');
  } finally {
    await agent.close();
    await new Promise(resolve=>server.close(resolve));
  }
});
test('Miniflare normal worker dispatch remains compatible',async()=>{
  const {Miniflare}=require('miniflare');
  const mf=new Miniflare({modules:true,script:'export default {fetch(){return new Response("mc2-ok")}}'});
  try {
    const response=await mf.dispatchFetch('http://localhost/');
    assert.equal(response.status,200);
    assert.equal(await response.text(),'mc2-ok');
  } finally { await mf.dispose(); }
});
