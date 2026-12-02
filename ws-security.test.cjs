const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createRequire}=require('node:module');
const {once}=require('node:events');
const mr=createRequire(require.resolve('miniflare'));
test('Miniflare resolves the patched ws release',()=>assert.equal(mr('ws/package.json').version,'8.23.0'));
test('normal localhost WebSocket round trip',{timeout:5000},async()=>{
 const {WebSocket,WebSocketServer}=mr('ws');
 const server=new WebSocketServer({host:'127.0.0.1',port:0});
 let client;
 try {await once(server,'listening');server.on('connection',peer=>peer.on('message',data=>peer.send(data)));
 client=new WebSocket('ws://127.0.0.1:'+server.address().port);await once(client,'open');
 const reply=once(client,'message');client.send('compatibility');assert.equal((await reply)[0].toString(),'compatibility');
 }finally{client?.terminate();for(const peer of server.clients)peer.terminate();await new Promise(r=>server.close(r));}
});
test('Miniflare normal worker dispatch',{timeout:15000},async()=>{const {Miniflare}=require('miniflare');const mf=new Miniflare({modules:true,script:'export default {fetch(){return new Response("ok")}}',host:'127.0.0.1',port:0});try{const r=await mf.dispatchFetch('http://localhost/');assert.equal(await r.text(),'ok');}finally{await mf.dispose();}});

