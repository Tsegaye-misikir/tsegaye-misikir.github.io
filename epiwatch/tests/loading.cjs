const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');

test('initial HTML is a small readable shell with deferred cacheable application scripts', () => {
  assert.ok(Buffer.byteLength(html) < 25000, `HTML shell is ${Buffer.byteLength(html)} bytes`);
  assert.match(html, /class="startup" role="status"/);
  assert.match(html, /<noscript>/);
  assert.ok(!html.includes('data:font/woff2;base64'));
  assert.ok(!html.includes('function forecastSeries('));
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length >= 4);
  for (const [, attrs, content] of scripts) {
    assert.match(attrs, /\bdefer\b/); assert.match(attrs, /\bsrc="[^\"]+\.js\?v=/);
    assert.equal(content.trim(), '');
  }
});

test('fonts and initial directory are external resources without inline decoding work', () => {
  const fonts = [...styles.matchAll(/url\(([^)]*\.woff2[^)]*)\)/g)].map(x => x[1].replace(/['"]/g, '').split('?')[0]);
  assert.equal(fonts.length, 4);
  for (const name of fonts) {
    const bytes = fs.readFileSync(path.join(root, name));
    assert.equal(bytes.subarray(0, 4).toString(), 'wOF2');
  }
  assert.ok(!styles.includes('data:font/woff2;base64'));
  assert.ok(!app.includes("$('#directory').textContent"));
  const directory = JSON.parse(fs.readFileSync(path.join(root, 'directory-v1.json'), 'utf8'));
  assert.ok(Array.isArray(directory.data[0]));
  assert.equal(directory.build, html.match(/name="epiwatch-build" content="([^"]+)"/)[1]);
});
