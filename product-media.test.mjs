import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProducts } from './data.js';
import { displayImage, displayGallery } from './product-media.js';

function dimensions(url) {
  const bytes = Buffer.from(url.split(',')[1], 'base64');
  const type = bytes.toString('ascii', 12, 16);
  if (type === 'VP8X') return [1 + bytes.readUIntLE(24, 3), 1 + bytes.readUIntLE(27, 3)];
  if (type === 'VP8 ') return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
  assert.equal(type, 'VP8L');
  const bits = bytes.readUInt32LE(21);
  return [(bits & 0x3fff) + 1, ((bits >>> 14) & 0x3fff) + 1];
}

test('all 107 two-dimensional product views select the 420px studio original', () => {
  for (const product of buildProducts()) {
    assert.deepEqual(dimensions(displayImage(product)), [420, 420], product.sku);
    assert.deepEqual(dimensions(product.image), [196, 196], '3D cutouts stay intact');
    assert.equal(displayGallery(product)[0], displayImage(product));
    assert.deepEqual(new Set(displayGallery(product)), new Set(product.gallery));
  }
});

test('studio selection preserves source order and falls back to the cutout', () => {
  const product = { image: 'cutout', gallery: ['cutout', 'studio', 'detail'] };
  assert.equal(displayImage(product), 'studio');
  assert.deepEqual(displayGallery(product), ['studio', 'cutout', 'detail']);
  assert.deepEqual(product.gallery, ['cutout', 'studio', 'detail']);
  assert.equal(displayImage({ image: 'cutout' }), 'cutout');
  assert.deepEqual(displayGallery({ image: 'cutout' }), ['cutout']);
  assert.deepEqual(displayGallery({ image: 'cutout', gallery: [] }), ['cutout']);
});
