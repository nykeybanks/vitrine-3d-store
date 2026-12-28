export const STORE_STATE_KEY = 'qyxstore-state-v1';
export const STORE_STATE_VERSION = 1;

const cleanIds = (ids, knownIds) => [...new Set(Array.isArray(ids) ? ids.filter((id) => knownIds.has(id)) : [])];

export function collectionForCategory(category) {
  return category === 'clothing' ? 'wear' : 'gear';
}

export function filterProducts(products, options = {}) {
  const {
    brand = 'all',
    category = 'all',
    query = '',
    savedOnly = false,
    savedIds = []
  } = options;
  const needle = String(query).trim().toLowerCase();
  const saved = new Set(savedIds);

  return products.filter((product) => {
    const productBrand = collectionForCategory(product.cat);
    if (brand !== 'all' && productBrand !== brand) return false;
    if (category !== 'all' && product.cat !== category) return false;
    if (savedOnly && !saved.has(product.id)) return false;
    if (!needle) return true;
    return [product.title, product.kind, product.color, product.sku, product.cat]
      .some((value) => String(value ?? '').toLowerCase().includes(needle));
  });
}

export function readStoreState(storage, knownIds) {
  const empty = { version: STORE_STATE_VERSION, savedIds: [], demoBag: [] };
  try {
    const raw = storage.getItem(STORE_STATE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (parsed?.version !== STORE_STATE_VERSION) return empty;
    const savedIds = cleanIds(parsed.savedIds, knownIds);
    const quantities = new Map();
    if (Array.isArray(parsed.demoBag)) {
      for (const entry of parsed.demoBag) {
        if (!knownIds.has(entry?.id)) continue;
        const quantity = Number(entry.quantity);
        if (!Number.isInteger(quantity) || quantity < 1) continue;
        quantities.set(entry.id, Math.min(99, (quantities.get(entry.id) || 0) + quantity));
      }
    }
    return {
      version: STORE_STATE_VERSION,
      savedIds,
      demoBag: [...quantities].map(([id, quantity]) => ({ id, quantity }))
    };
  } catch {
    return empty;
  }
}

export function writeStoreState(storage, state) {
  try {
    storage.setItem(STORE_STATE_KEY, JSON.stringify({
      version: STORE_STATE_VERSION,
      savedIds: state.savedIds,
      demoBag: state.demoBag
    }));
    return true;
  } catch {
    return false;
  }
}

export function changeBagQuantity(demoBag, id, delta) {
  const current = demoBag.find((entry) => entry.id === id)?.quantity || 0;
  const next = Math.max(0, Math.min(99, current + delta));
  const withoutItem = demoBag.filter((entry) => entry.id !== id);
  return next ? [...withoutItem, { id, quantity: next }] : withoutItem;
}
