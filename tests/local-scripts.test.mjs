// Run with: node --test tests/local-scripts.test.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test('the offline demo loads Three.js before OrbitControls', async () => {
  const page = new URL('../index.html', import.meta.url);
  const html = await readFile(page, 'utf8');
  const scripts = [...html.matchAll(/<script\b[^>]*?\ssrc=["']([^"']+)["']/gi)]
    .map(match => match[1]);

  const three = scripts.indexOf('lib/three.min.js');
  const controls = scripts.indexOf('lib/OrbitControls.js');
  assert.ok(three >= 0, 'missing local Three.js script');
  assert.ok(controls >= 0, 'missing local OrbitControls script');
  assert.ok(three < controls, 'OrbitControls must come after Three.js');

  for (const src of [scripts[three], scripts[controls]]) {
    const file = await readFile(new URL(src, page));
    assert.ok(file.length > 0, src + ' is empty');
  }
});
