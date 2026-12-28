import { displayImage } from './product-media.js';

// Native interface and original merchandise remain separate from generated scenery.
export function initStorefront(store) {
  const root = store.root;
  const home = root.querySelector('[data-editorial]');
  const items = store.items;
  const product = (sku) => items.find((item) => item.sku === sku);
  const arrow = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
  const image = (sku, index = 0, featured = false) => {
    const item = product(sku);
    return `<button type="button" class="editorial-product${featured ? ' editorial-feature' : ''}" data-editorial-product="${item.id}" aria-label="View ${item.title}"><span class="editorial-product-photo"><img src="${displayImage(item)}" alt="${item.title} — ${item.color}" width="420" height="420" loading="${featured ? 'lazy' : 'eager'}" decoding="async"${!featured && index === 0 ? ' fetchpriority="high"' : ''}></span><span class="editorial-product-caption"><span><small>${item.sku} / ${item.color}</small><strong>${item.title.replace(/^QYX /, '')}</strong></span>${arrow}</span></button>`;
  };
  const scenes = {
    store: {
      title: 'QYXstore', subtitle: 'Beyond the everyday.', eyebrow: 'QUANTUMYIELD / COLLECTION 01',
      description: 'A considered wardrobe. A different perspective. Discover apparel and essentials in our Monochrome Canyon.',
      skus: ['VIS-002', 'VIS-028'], action: 'Discover the collection', target: 'all'
    },
    wear: {
      title: 'QYXwear', subtitle: 'Form. Function. Forward.', eyebrow: '01 / THE APPAREL EDIT',
      description: 'Clean silhouettes. Considered layers. Explore the QYXwear collection, from base layers to outerwear.',
      skus: ['VIS-001', 'VIS-003'], action: 'Explore apparel', target: 'wear'
    },
    gear: {
      title: 'QYXgear', subtitle: 'Carry your own direction.', eyebrow: '02 / THE ESSENTIALS EDIT',
      description: 'From the daily commute to a change of scenery. Discover footwear, bags and the finishing details.',
      skus: ['VIS-027', 'VIS-019'], action: 'Explore gear', target: 'gear'
    }
  };
  function render(scene = 'store') {
    const content = scenes[scene] || scenes.store;
    root.classList.add('is-editorial');
    home.dataset.scene = scene;
    store.closePanel();
    home.innerHTML = `
      <section class="editorial-hero" aria-labelledby="editorial-title">
        <div class="editorial-heading"><p class="editorial-eyebrow">${content.eyebrow}</p><h1>${content.title}</h1><h2 id="editorial-title">${content.subtitle}</h2><p class="editorial-description">${content.description}</p><div class="editorial-actions"><button type="button" class="editorial-cta" data-editorial-action="${content.target}">${content.action}${arrow}</button><button type="button" class="editorial-room-link" data-editorial-action="room"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="m12 3 9 5v8l-9 5-9-5V8l9-5Zm0 10 9-5M12 13 3 8m9 5v8"/></svg> Enter the 3D boutique ${arrow}</button></div></div>
        <div class="editorial-composition">${content.skus.map((sku, index) => image(sku, index)).join('')}<span class="editorial-stage-label">THE MONOCHROME STUDY / 01</span></div>
        <span class="editorial-edition">MONOCHROME CANYON — EST. 2026</span>
        <span class="editorial-scroll" aria-hidden="true">EXPLORE BELOW ↓</span>
      </section>
      <div class="editorial-collection-bar"><span>A new perspective on the everyday</span><span>QYXwear <i>×</i> QYXgear</span><span>${items.length} pieces to explore</span></div>
      <section class="editorial-edit" aria-labelledby="edit-title"><div class="editorial-section-heading"><div><p class="editorial-eyebrow">THE CURATED SELECTION</p><h2 id="edit-title">In focus.</h2></div><button type="button" data-editorial-action="all">View all pieces ${arrow}</button></div><div class="editorial-feature-grid">${['VIS-006','VIS-010','VIS-009','VIS-019'].map((sku, index) => image(sku, index, true)).join('')}</div></section>
      <div class="editorial-cards">
        <button type="button" class="editorial-promo" data-editorial-scene="wear"><div><small>01 / APPAREL</small><strong>QYXwear</strong><span>Shape your everyday.</span><em>Explore apparel ${arrow}</em></div><img src="${displayImage(product('VIS-002'))}" width="420" height="420" loading="lazy" decoding="async" alt="Platinum quarter zip apparel"></button>
        <button type="button" class="editorial-promo" data-editorial-scene="gear"><div><small>02 / ESSENTIALS</small><strong>QYXgear</strong><span>Equipped for what’s next.</span><em>Explore essentials ${arrow}</em></div><img src="${displayImage(product('VIS-019'))}" width="420" height="420" loading="lazy" decoding="async" alt="Graphite trail footwear"></button>
      </div>
      <nav class="editorial-filters" aria-label="Shop by category">${[['all','All pieces'],['clothing','Apparel'],['shoes','Footwear'],['bags','Bags'],['caps','Accessories']].map(([id,label])=>`<button type="button" data-editorial-category="${id}">${label}</button>`).join('')}</nav>
      <p class="editorial-disclaimer">QYXstore / Storefront concept · Demo collection · No payments or orders</p>`;
    root.querySelectorAll('[data-editorial-scene]').forEach(button => button.setAttribute('aria-current', button.dataset.editorialScene === scene ? 'page' : 'false'));
    home.scrollTop = 0;
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-editorial-scene], [data-editorial-product], [data-editorial-action], [data-editorial-category]');
    if (!button) return;
    if (button.dataset.editorialScene) return render(button.dataset.editorialScene);
    if (button.dataset.editorialProduct) {
      const index = items.findIndex(item => item.id === button.dataset.editorialProduct);
      store.openProduct(index, root.querySelector('[data-home]'));
      return;
    }
    if (button.dataset.editorialCategory) {
      store.openCollection('all');
      store.catalogFilter.value = button.dataset.editorialCategory;
      store.renderCatalog();
      return;
    }
    if (button.dataset.editorialAction === 'room') {
      root.classList.remove('is-editorial');
      store.go('store');
      return;
    }
    store.openCollection(button.dataset.editorialAction);
  });
  root.querySelector('[data-search-open]').addEventListener('click', () => {
    store.openCollection('all');
    store.catalogSearch.focus();
  });
  render('store');
  fetch('./art-manifest.json').then(response => response.ok ? response.json() : null).then(art => {
    if (art?.images?.wide) home.style.setProperty('--canyon-wide', `url("${art.images.wide}")`);
    if (art?.images?.portrait) home.style.setProperty('--canyon-portrait', `url("${art.images.portrait}")`);
  }).catch(() => { /* The procedural graphite fallback remains visible. */ });
}
