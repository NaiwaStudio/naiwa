import test from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../server.mjs';

let server;
let base;

test.before(async () => {
  server = await startServer(0);
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => new Promise((resolve) => server.close(resolve)));

test('serves the game shell and ES modules with the right MIME type', async () => {
  const html = await fetch(`${base}/`);
  assert.equal(html.status, 200);
  assert.match(html.headers.get('content-type'), /^text\/html/);
  assert.equal(html.headers.get('cache-control'), 'no-cache');
  assert.equal(html.headers.get('x-powered-by'), null);
  assert.match(await html.text(), /奶蛙/);

  const js = await fetch(`${base}/campaign.js`);
  assert.equal(js.status, 200);
  assert.match(js.headers.get('content-type'), /^(text|application)\/javascript/);
});

test('compresses text responses when the client accepts gzip', async () => {
  const res = await fetch(`${base}/campaign.js`, { headers: { 'Accept-Encoding': 'gzip' } });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-encoding') || '', /^(gzip|br|deflate)$/);
  assert.equal(res.headers.get('vary'), 'Accept-Encoding');
  assert.ok((await res.text()).includes('export'));
});

test('supports byte ranges for audio seeking', async () => {
  const res = await fetch(`${base}/assets/bull-call.mp3`, { headers: { Range: 'bytes=0-99' } });
  assert.equal(res.status, 206);
  assert.match(res.headers.get('content-range'), /^bytes 0-99\/\d+$/);
  assert.equal(res.headers.get('accept-ranges'), 'bytes');
  assert.equal((await res.arrayBuffer()).byteLength, 100);
});

test('answers HEAD without a body and hides unknown paths behind a plain 404', async () => {
  const head = await fetch(`${base}/index.html`, { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal((await head.text()).length, 0);

  const missing = await fetch(`${base}/missing-file.js`);
  assert.equal(missing.status, 404);
  assert.equal(await missing.text(), 'Not found');
});

test('blocks path traversal attempts instead of leaking repository files', async () => {
  for (const probe of ['/..%2fpackage.json', '/%2e%2e/package.json', '/..%5cpackage.json']) {
    const res = await fetch(base + probe);
    assert.ok([403, 404].includes(res.status), `${probe} returned ${res.status}`);
    const body = await res.text();
    assert.doesNotMatch(body, /naiwa-binding|"dependencies"/);
  }
});
