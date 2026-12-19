import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const html = await readFile(new URL('index.html', root), 'utf8');
const app = await readFile(new URL('app.js', root), 'utf8');
const dataSource = await readFile(new URL('data.js', root), 'utf8');
const { buildProducts, CATEGORY_LABELS } = await import(`data:text/javascript;base64,${Buffer.from(dataSource).toString('base64')}`);

test('QYXstore branding reaches the page and 3D sign', () => {
  assert.match(html, /<title>QYXstore/);
  assert.match(html, /<b>QYXstore<\/b>/);
  assert.match(html, /id="qyx-store"/);
  assert.match(app, /getElementById\('qyx-store'\)/);
  assert.match(app, /createWallSignTexture\('QYXSTORE'/);
  assert.doesNotMatch(html + app, /vitrine/i);
  assert.match(html, /No payments or orders are processed/);
});

test('every queried data hook has a corresponding element', () => {
  const hooks = [...app.matchAll(/querySelector(?:All)?\('\[([a-z-]+)\]'\)/g)].map(m => m[1]);
  assert.ok(hooks.length > 30);
  for (const hook of hooks) assert.ok(html.includes(hook), `Missing ${hook}`);
});

test('catalog retains all sections, unique ids and QYX names', () => {
  const products = buildProducts();
  assert.ok(products.length >= 26);
  assert.equal(new Set(products.map(p => p.id)).size, products.length);
  for (const p of products) {
    assert.match(p.title, /^QYX /);
    assert.ok(p.cat in CATEGORY_LABELS);
    assert.ok(Number.isFinite(p.price) && p.price > 0);
  }
  assert.deepEqual([...new Set(products.map(p => p.cat))].sort(), ['bags', 'caps', 'clothing', 'shoes']);
});

test('all product, swatch and gallery images exist', async () => {
  for (const p of buildProducts()) {
    for (const path of [p.image, ...(p.gallery || []), ...(p.swatches || []).map(s => s.image)].filter(Boolean)) {
      await access(new URL(path, root));
    }
  }
});
