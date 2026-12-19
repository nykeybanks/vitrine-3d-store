import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('./', import.meta.url);
const html = await readFile(new URL('index.html', root), 'utf8');
const app = await readFile(new URL('app.js', root), 'utf8');
const { buildProducts, CATEGORY_LABELS } = await import('./data.js');
const { PRODUCT_MEDIA } = await import('./media.js');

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
  assert.equal(products.length, 107);
  assert.equal(new Set(products.map(p => p.id)).size, products.length);
  for (const p of products) {
    assert.match(p.title, /^QYX /);
    assert.ok(p.cat in CATEGORY_LABELS);
    assert.equal(p.price, null, 'Uploaded media does not supply a price');
    assert.equal(p.sizes, undefined);
    assert.equal(p.plans, undefined);
  }
  assert.deepEqual([...new Set(products.map(p => p.cat))].sort(), ['bags', 'caps', 'clothing', 'shoes']);
});

test('all product, swatch and gallery images exist', async () => {
  for (const p of buildProducts()) {
    for (const path of [p.image, p.thumbnail, ...(p.gallery || []), ...(p.swatches || []).map(s => s.image)].filter(Boolean)) {
      assert.match(path, /^data:image\/webp;base64,/);
      const bytes = Buffer.from(path.split(',')[1], 'base64');
      assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    }
  }
});


test('all 400 uploaded images belong to the replacement catalog', () => {
  const media = Object.values(PRODUCT_MEDIA);
  assert.equal(Object.keys(PRODUCT_MEDIA).length, 400);
  const references = new Set(buildProducts().flatMap(p => [p.image, p.thumbnail, ...p.gallery]));
  for (const image of media) assert.ok(references.has(image), 'Unreferenced uploaded image');
});

test('finite 3D displays cannot overflow their fixtures', () => {
  const products = buildProducts();
  const limits = { clothing: 10, caps: 6, bags: 4, shoes: 6 };
  for (const [category, limit] of Object.entries(limits)) {
    assert.equal(products.filter(p => p.cat === category && p.featured).length, limit);
  }
  assert.ok(products.every(p => p.image.startsWith('data:image/webp;base64,')));
  assert.ok(products.every(p => p.gallery.length >= 2));
});
