import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { once } from 'node:events';

// Run after `npm run build`. The local API lets us change a store between
// requests without altering a producer's data or waiting for a cache expiry.
const block = (type, color, settings = {}) => ({ id: `test-${type}`, type, settings: { sectionColor: color, ...settings } });
const license = { id: 'license-1', type: 'MP3', name: 'MP3', priceCents: 1000, deliveryFormat: 'MP3', maxStreams: null, maxDownloads: null, maxVideos: null, commercialUse: true, exclusive: false, includesStems: false, terms: null, requiresCredit: false, enabled: true, sortOrder: 0, version: 1, contractVersion: 1 };
const store = {
  producer: { id: 'producer-1', username: 'test-producer', displayName: 'Test Producer', email: null, avatarUrl: null, bio: null, socialLinks: {}, followersCount: 0, followingCount: 0, paymentMethods: { mercadopago: false, paypal: false } },
  landing: { enabled: true, primaryColor: '#123456', secondaryColor: '#654321', heroTitle: null, heroSubtitle: null, logoUrl: null, coverUrl: null, seoTitle: null, seoDescription: null, document: { version: 1, blocks: [
    block('hero', '#100001', { buttonColor: '#200001' }),
    block('catalog', '#100002', { buttonColor: '#200002', 'beatCardColor:beat-1': '#300002', 'beatButtonColor:beat-1': '#400002' }),
    block('stats', '#100003', { stat1Color: '#300003' }),
    block('richText', '#100004'), block('cta', '#100005', { buttonColor: '#200005', buttonLabel: 'Action', buttonUrl: '#' }),
    block('image', '#100006'), block('video', '#100007'), block('services', '#100008', { buttonColor: '#200008' }),
    block('licenseInfo', '#100009', { buttonColor: '#200009', 'licenseCardColor:license-1': '#300009', 'licenseButtonColor:license-1': '#400009' }),
    block('contact', '#10000a', { buttonColor: '#20000a' }), block('spacer', '#10000b'),
  ] } },
  beats: [{ id: 'beat-1', title: 'Test beat', description: null, tags: [], genre: null, mood: null, bpm: 120, musicalKey: null, status: 'PUBLISHED', scheduledAt: null, freeDownloadEnabled: false, freeDownloadMode: 'PERSONAL', likeCount: 0, audio: { id: 'audio-1', originalName: 'test.mp3', extension: 'mp3', sizeBytes: 1, audioUrl: '/test.mp3' }, cover: null, licenses: [license], freeDownloadLicense: null }], bundles: [],
};
const api = createServer((request, response) => {
  response.setHeader('content-type', 'application/json');
  const path = request.url ?? '';
  if (path.endsWith('/extras')) response.end(JSON.stringify({ products: [], services: [] }));
  else if (path.endsWith('/memberships')) response.end(JSON.stringify({ plans: [], contents: [] }));
  else if (path.includes('/playlists/')) response.end('[]');
  else response.end(JSON.stringify(store));
});
api.listen(0, '127.0.0.1');
await once(api, 'listening');
const apiPort = api.address().port;
const probe = createServer();
probe.listen(0, '127.0.0.1');
await once(probe, 'listening');
const webPort = probe.address().port;
await new Promise((resolve) => probe.close(resolve));
const next = spawn(process.execPath, ['./node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(webPort)], {
  env: { ...process.env, API_URL: `http://127.0.0.1:${apiPort}` }, stdio: ['ignore', 'pipe', 'pipe'],
});
let output = '';
next.stdout.on('data', (data) => { output += data; });
next.stderr.on('data', (data) => { output += data; });
try {
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (next.exitCode !== null) throw new Error(`Next exited: ${output}`);
    try { if ((await fetch(`http://127.0.0.1:${webPort}/`)).ok) { ready = true; break; } } catch { /* still starting */ }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  assert.ok(ready, `Next did not start: ${output}`);
  const page = async (path) => {
    const response = await fetch(`http://127.0.0.1:${webPort}${path}`, { headers: { 'x-mundo-sonoro-store-host': '1' } });
    assert.equal(response.status, 200, `Unexpected response for ${path}`);
    return response.text();
  };
  const first = await page('/test-producer');
  assert.match(first, /--store-primary:#123456/);
  for (const color of ['#100001', '#100002', '#100003', '#100004', '#100005', '#100006', '#100007', '#100008', '#100009', '#10000a', '#200001', '#200005', '#200008', '#20000a', '#300002', '#300003', '#300009', '#400002', '#400009']) {
    assert.ok(first.includes(color), `The published page did not render ${color}`);
  }
  store.landing.primaryColor = '#abcdef';
  store.landing.document.blocks.find((item) => item.type === 'hero').settings.buttonColor = '#fedcba';
  const updated = await page('/test-producer');
  assert.match(updated, /--store-primary:#abcdef/);
  assert.ok(updated.includes('#fedcba'), 'A section change must appear on the very next request');
  const preview = await page('/preview/test-producer');
  assert.match(preview, /--store-primary:#abcdef/);
  assert.ok(preview.includes('#fedcba'));
  console.log('Storefront publishing: general colors, section colors, individual cards/buttons and immediate updates passed.');
} finally {
  next.kill('SIGTERM');
  api.close();
}
