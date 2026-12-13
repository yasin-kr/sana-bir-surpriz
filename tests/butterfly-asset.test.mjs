import test from 'node:test';
import assert from 'node:assert/strict';

async function setup(t, name) {
  let image;
  let timeout;
  const previousImage = globalThis.Image;
  globalThis.Image = class { constructor() { image = this; } };
  t.after(() => { if (previousImage) globalThis.Image = previousImage; else delete globalThis.Image; });
  t.mock.method(globalThis, 'setTimeout', callback => { timeout = callback; return 1; });
  t.mock.method(globalThis, 'clearTimeout', () => {});
  const asset = await import(`../src/components/butterflyAsset.js?test=${name}`);
  const result = asset.prepareButterfly();
  return { asset, result, image, expire: () => timeout() };
}

test('waits for image decoding before starting the butterfly sequence', async t => {
  const { asset, result, image } = await setup(t, 'decode');
  let decoded;
  image.decode = () => new Promise(resolve => { decoded = resolve; });
  let ready = false;
  result.then(() => { ready = true; });
  const load = image.onload();
  await Promise.resolve();
  assert.equal(ready, false);
  decoded();
  await load;
  assert.equal(await result, asset.butterflySource);
  assert.equal(asset.prepareButterfly(), result);
});

test('failed downloads resolve to a visible embedded fallback', async t => {
  const { result, image } = await setup(t, 'error');
  image.onerror();
  assert.match(await result, /^data:image\/svg\+xml,/);
});

test('stalled downloads resolve without waiting forever', async t => {
  const { result, expire } = await setup(t, 'timeout');
  expire();
  assert.match(await result, /^data:image\/svg\+xml,/);
});
