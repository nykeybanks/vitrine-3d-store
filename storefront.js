// Native interface and original merchandise remain separate from generated scenery.
export function initStorefront(store) {
  const root = store.root;
  const home = root.querySelector('[data-editorial]');
  const items = store.items;
  const product = (sku) => items.find((item) => item.sku === sku);
  const image = (sku, className = '') => {
    const item = product(sku);
    return `<button type="button" class="editorial-product ${className}" data-editorial-product="${item.id}" aria-label="View ${item.title}"><img src="${item.image}" alt="${item.title}" draggable="false"></button>`;
  };
  const arrow = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m9 5 7 7-7 7"/></svg>';
  const scenes = {
    store: {
      title: 'QYXstore', subtitle: 'The boutique, reimagined.', eyebrow: 'QUANTUMYIELD / COLLECTION 01',
      composition: `<div class="editorial-rack"><span>QYXwear <small>APPAREL</small></span><div>${['VIS-001','VIS-002','VIS-003','VIS-006','VIS-010','VIS-009'].map(sku => image(sku)).join('')}</div></div><div class="editorial-plinth">${image('VIS-028')}<span>QYXgear<small>BAGS & ACCESSORIES</small></span></div>`,
      action: 'Enter the 3D boutique', target: 'room'
    },
    wear: {
      title: 'QYXwear', subtitle: 'Shape your everyday.', eyebrow: 'ENGINEERED FOR EVERY DAY',
      composition: `<div class="editorial-pair">${image('VIS-001')}${image('VIS-002')}</div>`,
      action: 'Explore apparel', target: 'wear'
    },
    gear: {
      title: 'QYXgear', subtitle: 'Equipped for what’s next.', eyebrow: 'ESSENTIALS / WITHOUT LIMITS',
      composition: `<div class="editorial-gear">${image('VIS-027','gear-bag')}${image('VIS-019','gear-shoe')}</div>`,
      action: 'Explore gear', target: 'gear'
    }
  };
  function render(scene = 'store') {
    const content = scenes[scene] || scenes.store;
    root.classList.add('is-editorial');
    home.dataset.scene = scene;
    store.closePanel();
    home.innerHTML = `
      <div class="editorial-hero">
        <div class="editorial-heading"><p class="editorial-eyebrow">${content.eyebrow}</p><p class="editorial-collection-title qyx-display">${content.title}</p><h1 class="qyx-trademark qyx-hero">${content.subtitle}</h1></div>
        <div class="editorial-composition">${content.composition}</div>
        <button type="button" class="editorial-cta" data-editorial-action="${content.target}">${content.action}${arrow}</button>
        <span class="editorial-edition">MONOCHROME CANYON — EST. 2026</span>
      </div>
      <div class="editorial-cards">
        <button type="button" class="editorial-promo" data-editorial-scene="wear"><div><strong>QYXwear</strong><span>Performance apparel<br>for every terrain</span><em>Explore apparel ${arrow}</em></div><img src="${product('VIS-002').image}" alt="Platinum quarter zip apparel"></button>
        <button type="button" class="editorial-promo" data-editorial-scene="gear"><div><strong>QYXgear</strong><span>Footwear, bags<br>and daily essentials</span><em>Explore essentials ${arrow}</em></div><img src="${product('VIS-019').image}" alt="Graphite trail footwear"></button>
      </div>
      <nav class="editorial-filters" aria-label="Shop by category">${[['all','All'],['clothing','Apparel'],['shoes','Footwear'],['bags','Bags'],['caps','Accessories']].map(([id,label])=>`<button type="button" data-editorial-category="${id}">${label}</button>`).join('')}</nav>
      <p class="editorial-disclaimer">Storefront concept · Demo collection · No payments or orders</p>`;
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
  // Relative manifest is also available when serving the static storefront locally.
  fetch('./art-manifest.json').then(response => response.ok ? response.json() : null).then(art => {
    if (art?.images?.wide) home.style.setProperty('--canyon-wide', `url("${art.images.wide}")`);
    if (art?.images?.portrait) home.style.setProperty('--canyon-portrait', `url("${art.images.portrait}")`);
  }).catch(() => { /* The procedural graphite fallback remains visible. */ });
}
