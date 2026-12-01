const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const spawn = require('cross-spawn');

test('CVE-2026-137199: resolved dependency is patched', () => {
  assert.equal(require('cross-spawn/package.json').version, '7.1.0');
  const lock = require('./package-lock.json');
  assert.equal(lock.packages['node_modules/cross-spawn'].version, '7.1.0');
});

test('normal executable invocation still succeeds', () => {
  const result = spawn.sync(process.execPath, ['--version'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), process.version);
});

test('Windows batch fixture rejects line breaks before execution', { skip: process.platform !== 'win32' }, () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mc2-cross-spawn-test-'));
  try {
    const fixture = path.join(dir, 'safe.cmd');
    fs.writeFileSync(fixture, '@echo off\r\nexit /b 0\r\n');
    assert.equal(spawn.sync(fixture, ['ordinary']).status, 0);
    assert.throws(() => spawn.sync(fixture, ['first\nsecond']), TypeError);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
