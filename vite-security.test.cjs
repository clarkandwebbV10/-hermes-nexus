const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

test('Vite resolves the pinned security release', () => {
  assert.equal(require('vite/package.json').version, '8.1.7');
});
test('Vite builds a trusted minimal browser fixture', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'mc2-vite-fixture-'));
  try {
    fs.writeFileSync(path.join(root, 'index.html'), '<div id="app"></div><script type="module" src="/main.js"></script>');
    fs.writeFileSync(path.join(root, 'main.js'), 'document.getElementById("app").textContent = "mc2-vite-smoke";');
    const { build } = await import('vite');
    const result = await build({root, configFile:false, logLevel:'silent', build:{write:false}});
    const chunks = (Array.isArray(result) ? result : [result]).flatMap(r => r.output || []);
    assert.ok(chunks.some(c => c.type === 'chunk' && c.code.includes('mc2-vite-smoke')));
  } finally { fs.rmSync(root,{recursive:true,force:true}); }
});
test('Vite resolves configuration with loopback-only host', async () => {
  const { resolveConfig } = await import('vite');
  const c = await resolveConfig({configFile:false,server:{host:'127.0.0.1'},logLevel:'silent'}, 'serve');
  assert.equal(c.server.host, '127.0.0.1');
});
