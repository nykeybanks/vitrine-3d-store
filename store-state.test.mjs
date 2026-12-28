import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import {
  STORE_STATE_KEY,
  STORE_STATE_VERSION,
  changeBagQuantity,
  filterProducts,
  readStoreState,
  writeStoreState
} from './store-state.js';

const products = [
  { id: 'wear-1', cat: 'clothing', title: 'QYX Anorak', color: 'Graphite', sku: 'VIS-001' },
  { id: 'gear-1', cat: 'bags', title: 'QYX Commuter Backpack', color: 'Black', sku: 'VIS-027' },
  { id: 'gear-2', cat: 'shoes', title: 'QYX Trail Shoe', color: 'Graphite', sku: 'VIS-019' }
];
const knownIds = new Set(products.map((product) => product.id));

function memoryStorage(initial = null) {
  const values = new Map(initial ? [[STORE_STATE_KEY, initial]] : []);
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    values
  };
}

test('filters by brand, category, observed terms and saved items', () => {
  assert.deepEqual(filterProducts(products, { brand: 'wear' }).map((product) => product.id), ['wear-1']);
  assert.deepEqual(filterProducts(products, { brand: 'gear', category: 'shoes' }).map((product) => product.id), ['gear-2']);
  assert.deepEqual(filterProducts(products, { query: 'graphite' }).map((product) => product.id), ['wear-1', 'gear-2']);
  assert.deepEqual(filterProducts(products, { savedOnly: true, savedIds: ['gear-1'] }).map((product) => product.id), ['gear-1']);
  assert.deepEqual(filterProducts(products, { query: 'not a product' }), []);
});

test('saved state and bag quantities persist as a versioned, validated schema', () => {
  const storage = memoryStorage();
  const state = { savedIds: ['wear-1'], demoBag: [{ id: 'gear-1', quantity: 2 }] };
  assert.equal(writeStoreState(storage, state), true);
  assert.deepEqual(JSON.parse(storage.values.get(STORE_STATE_KEY)), { version: STORE_STATE_VERSION, ...state });
  assert.deepEqual(readStoreState(storage, knownIds), { version: STORE_STATE_VERSION, ...state });
});

test('state loading drops unknown ids and invalid quantities; storage failures are harmless', () => {
  const invalid = JSON.stringify({ version: 1, savedIds: ['wear-1', 'unknown'], demoBag: [
    { id: 'gear-1', quantity: 2 }, { id: 'gear-2', quantity: 0 }, { id: 'unknown', quantity: 5 }
  ] });
  assert.deepEqual(readStoreState(memoryStorage(invalid), knownIds), {
    version: 1,
    savedIds: ['wear-1'],
    demoBag: [{ id: 'gear-1', quantity: 2 }]
  });
  const failingStorage = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  assert.deepEqual(readStoreState(failingStorage, knownIds), { version: 1, savedIds: [], demoBag: [] });
  assert.equal(writeStoreState(failingStorage, {}), false);
});

test('bag changes cap quantity and remove empty lines', () => {
  assert.deepEqual(changeBagQuantity([], 'gear-1', 1), [{ id: 'gear-1', quantity: 1 }]);
  assert.deepEqual(changeBagQuantity([{ id: 'gear-1', quantity: 98 }], 'gear-1', 10), [{ id: 'gear-1', quantity: 99 }]);
  assert.deepEqual(changeBagQuantity([{ id: 'gear-1', quantity: 1 }], 'gear-1', -1), []);
});

test('paid fal submissions stay disabled and never disclose the server credential', () => {
  const require = createRequire(import.meta.url);
  const generationsRoute = require('./api/studio/generations.js');
  const invoke = (method) => {
    const response = {
      headers: {},
      statusCode: 200,
      body: null,
      setHeader(name, value) { this.headers[name] = value; return this; },
      status(code) { this.statusCode = code; return this; },
      json(body) { this.body = body; return this; }
    };
    generationsRoute({ method, body: { batchId: 'QYXstore-Canyon-B01' } }, response);
    return response;
  };
  for (const method of ['GET', 'POST']) {
    const response = invoke(method);
    assert.equal(response.statusCode, 503);
    assert.equal(response.body.status, 'disabled');
    assert.doesNotMatch(JSON.stringify(response.body), /FAL_KEY|secret|token/i);
    assert.equal(response.headers['Cache-Control'], 'no-store');
  }
  assert.equal(invoke('DELETE').statusCode, 405);
});
