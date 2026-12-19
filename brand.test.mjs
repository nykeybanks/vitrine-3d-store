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
  const limits = { clothing: 16, caps: 12, bags: 8, shoes: 8 };
  for (const [category, limit] of Object.entries(limits)) {
    assert.equal(products.filter(p => p.cat === category && p.featured).length, limit);
  }
  assert.ok(products.every(p => p.image.startsWith('data:image/webp;base64,')));
  assert.ok(products.every(p => p.gallery.length >= 2));
});

test('expanded displays fit within the room without overlapping product slots', () => {
  const products = buildProducts();
  const layouts = {
    clothing: { columns: 8, width: 0.64, height: 0.9, gap: 0.82, rowGap: 1.24, top: 2.42, start: -2.87, min: -3.5, max: 3.5 },
    caps: { columns: 4, width: 0.42, height: 0.36, gap: 0.68, rowGap: 0.63, top: 2.48, start: -2.55, min: -2.925, max: -0.075 },
    bags: { columns: 4, width: 0.4, height: 0.52, gap: 0.56, rowGap: 0.9, top: 2.37, start: 0.72, min: 0.45, max: 2.65 },
    shoes: { columns: 4, width: 0.59, height: 0.3, gap: 0.73, rowGap: 0.85, top: 2.13, start: -2.05, min: -2.45, max: 0.55 }
  };
  for (const [category, layout] of Object.entries(layouts)) {
    assert.ok(layout.gap > layout.width);
    assert.ok(layout.rowGap > layout.height);
    products.filter(p => p.cat === category && p.featured).forEach((product, index) => {
      const horizontal = layout.start + (index % layout.columns) * layout.gap;
      const vertical = layout.top - Math.floor(index / layout.columns) * layout.rowGap;
      assert.ok(horizontal - layout.width / 2 >= layout.min, product.sku);
      assert.ok(horizontal + layout.width / 2 <= layout.max, product.sku);
      assert.ok(vertical - layout.height / 2 > 0, product.sku);
      assert.ok(vertical + layout.height / 2 < 3.9, product.sku);
    });
  }
});
