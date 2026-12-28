import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildProducts } from './data.js';
const source = await readFile(new URL('./storefront.js', import.meta.url), 'utf8');
const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');
test('editorial product compositions reference existing original catalog entries', () => {
  const products = buildProducts();
  const skus = [...source.matchAll(/'(VIS-\d+)'/g)].map(match => match[1]);
  assert.ok(skus.length > 8);
  for (const sku of skus) assert.ok(products.some(product => product.sku === sku), sku);
});
test('editorial home preserves room access and category navigation', () => {
  assert.match(source, /Enter the 3D boutique/);
  assert.match(source, /store\.go\('store'\)/);
  assert.match(source, /store\.openProduct/);
  for (const scene of ['store','wear','gear']) assert.ok(html.includes(`data-editorial-scene="${scene}"`));
  assert.match(source, /store\.catalogFilter\.value = button\.dataset\.editorialCategory/);
});
test('paid generation is a build-only explicit opt-in, not a browser action', async () => {
  const build = await readFile(new URL('./scripts/generate-art.mjs', import.meta.url), 'utf8');
  assert.match(build, /--approved-two-images/);
  assert.match(build, /process\.env\.FAL_KEY/);
  assert.doesNotMatch(source, /FAL_KEY|fal\.run|Authorization/);
  assert.match(build, /num_images: 1/);
});
test('the interactive brand masthead overrides the original decorative pointer rule', async () => {
  const css = await readFile(new URL('./styles.css', import.meta.url), 'utf8');
  assert.match(css, /\.vs \.editorial-mast\s*\{\s*pointer-events: auto;\s*\}/);
});
