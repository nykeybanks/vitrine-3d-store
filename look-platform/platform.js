import { MODES, normalizeIndex, ringPosition, validateConfig, safeImage } from './core.js';
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img = value => escape(safeImage(value));
export function mountLookPlatform(root, options) {
  const config = validateConfig(options);
  let mode = config.mode || 'orbit', active = normalizeIndex(config.initialIndex || 0, config.looks.length), expanded = false;
  let saved = new Set(), drag = null;
  const key = config.storageKey || 'qyx-look-platform:v1';
  if (config.persistSaved !== false) { try { saved = new Set(JSON.parse(localStorage.getItem(key) || '[]').filter(id => config.looks.some(l => l.id === id))); } catch {} }
  root.classList.add('qlp');
  function emit(name, detail) { root.dispatchEvent(new CustomEvent(`look:${name}`, { detail, bubbles: true })); }
  function move(delta) { active = normalizeIndex(active + delta, config.looks.length); expanded = false; render(); emit('change', { look: config.looks[active], index: active, mode }); }
  function render(focus = '') {
    const look = config.looks[active];
    root.dataset.mode = mode; root.dataset.expanded = String(expanded);
    root.innerHTML = `<header class="qlp-header"><div><p>${escape(config.eyebrow || 'QYXSTORE / INTERACTIVE EDIT')}</p><h1>${escape(config.title || 'The Look Platform')}</h1></div><nav aria-label="Look layout">${MODES.map((m,i)=>`<button type="button" data-mode="${m}" aria-pressed="${m===mode}">${['A · Orbit','B · Atelier','Blend'][i]}</button>`).join('')}</nav></header>
      <div class="qlp-workspace"><section class="qlp-stage" tabindex="0" aria-label="Look ring. Left and right arrows rotate; Enter opens the active look; Escape closes details.">
      <div class="qlp-rings" aria-hidden="true"></div><div class="qlp-stage-title" aria-hidden="true">${escape(config.brand || 'QYX')}<small>EVERY ANGLE. YOUR EDIT.</small></div>
      ${config.looks.map((l,i)=>{const p=ringPosition(i,active,config.looks.length,config.radius ?? 35);return `<button type="button" class="qlp-look" data-pick="${i}" aria-label="${escape(l.title)}${i===active?', active look':''}" aria-pressed="${i===active}" style="--x:${p.x}%;--y:${p.y}%;--scale:${p.scale};z-index:${Math.round(p.depth*10)+1}"><img src="${img(l.image)}" alt="${escape(l.title)}" draggable="false"><span>${escape(l.title)}</span></button>`;}).join('')}
      <div class="qlp-hud"><button type="button" data-prev aria-label="Previous look">←</button><div><p aria-live="polite">${String(active+1).padStart(2,'0')} / ${String(config.looks.length).padStart(2,'0')} · ${escape(look.title)}</p><small>Drag to rotate · Arrow keys to explore</small></div><button type="button" data-next aria-label="Next look">→</button></div>
      <button type="button" class="qlp-open" data-open>${expanded?'Close details':'View this look'} <span class="qlp-chevron" aria-hidden="true"></span></button></section>
      <aside class="qlp-details" aria-label="Look details" ${mode==='orbit'&&!expanded?'hidden':''}><p class="qlp-eyebrow">${escape(look.collection || 'QYXWEAR / QYXGEAR')}</p><h2>${escape(look.title)}</h2><p>${escape(look.description || 'Explore a curated combination from the collection.')}</p><div class="qlp-focus"><img src="${img(look.image)}" alt="${escape(look.title)}">${look.products.map((p,i)=>`<button type="button" class="qlp-hotspot" data-hotspot="${i}" style="left:${Math.min(90,Math.max(10,p.hotspot?.x ?? 50))}%;top:${Math.min(90,Math.max(10,p.hotspot?.y ?? 25+i*24))}%" aria-label="Inspect ${escape(p.title)}">${i+1}</button>`).join('')}</div>
      <div class="qlp-products">${look.products.map((p,i)=>`<button type="button" data-product="${i}" class="qlp-product"><img src="${img(p.image)}" alt=""><span><strong>${escape(p.title)}</strong><small>${escape(p.subtitle || p.id)}</small><small>${escape(p.priceLabel || 'Price on request')}</small></span><span class="qlp-chevron" aria-hidden="true"></span></button>`).join('')}</div>
      <button type="button" class="qlp-save" data-save aria-pressed="${saved.has(look.id)}">${saved.has(look.id)?'Saved look':'Save this look'}</button>${config.enableAddLook?'<button type="button" class="qlp-save" data-add>Add look to demo bag</button>':''}<p class="qlp-note">${escape(config.disclaimer || 'Demo collection · No orders or payments')}</p></aside></div>
      <p class="qlp-status" role="status" aria-live="polite"></p>`;
    if (focus) root.querySelector(focus)?.focus({ preventScroll: true });
  }
  function click(event) {
    const b=event.target.closest('button');if(!b||!root.contains(b))return;
    if(b.dataset.mode){mode=b.dataset.mode;expanded=false;render(`[data-mode="${mode}"]`);emit('mode',{mode});}
    else if(b.hasAttribute('data-prev'))move(-1);
    else if(b.hasAttribute('data-next'))move(1);
    else if(b.dataset.pick!==undefined){const next=Number(b.dataset.pick);expanded=next===active?!expanded:false;active=next;render();emit('change',{look:config.looks[active],index:active,mode});}
    else if(b.hasAttribute('data-open')){expanded=!expanded;render('[data-open]');}
    else if(b.hasAttribute('data-save')){const look=config.looks[active];saved.has(look.id)?saved.delete(look.id):saved.add(look.id);if(config.persistSaved!==false)try{localStorage.setItem(key,JSON.stringify([...saved]));}catch{}render('[data-save]');emit('save',{look,saved:saved.has(look.id)});}
    else if(b.hasAttribute('data-add')){const look=config.looks[active];config.onAddLook?.(look);emit('add',{look});root.querySelector('.qlp-status').textContent='Look sent to the host demo bag.';}
    else if(b.dataset.hotspot!==undefined){root.querySelector(`[data-product="${b.dataset.hotspot}"]`)?.focus();}
    else if(b.dataset.product!==undefined){const product=config.looks[active].products[Number(b.dataset.product)];config.onProduct?.(product,config.looks[active]);emit('product',{product,look:config.looks[active]});root.querySelector('.qlp-status').textContent=`Selected ${product.title}`;}
  }
  function keydown(e){if(!e.target.closest('.qlp-stage'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);root.querySelector('.qlp-stage').focus();}else if(e.key==='Enter'&&e.target.classList.contains('qlp-stage')){expanded=!expanded;render('.qlp-stage');}else if(e.key==='Escape'){expanded=false;render('.qlp-stage');}}
  function down(e){if(e.button!==0||!e.target.closest('.qlp-stage')||e.target.closest('.qlp-hud,.qlp-open'))return;drag={x:e.clientX,y:e.clientY};}
  function up(e){if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)){move(dx<0?1:-1);suppress=true;setTimeout(()=>suppress=false,0);}}
  let suppress=false;const capture=e=>{if(suppress){e.stopPropagation();e.preventDefault();}};
  root.addEventListener('click',capture,true);root.addEventListener('click',click);root.addEventListener('keydown',keydown);root.addEventListener('pointerdown',down);window.addEventListener('pointerup',up);
  render();
  return { setMode(value){if(!MODES.includes(value))throw new Error('Unknown mode');mode=value;render();}, next(){move(1);}, previous(){move(-1);}, getState(){return {mode,index:active,lookId:config.looks[active].id,savedIds:[...saved]};}, destroy(){root.removeEventListener('click',capture,true);root.removeEventListener('click',click);root.removeEventListener('keydown',keydown);root.removeEventListener('pointerdown',down);window.removeEventListener('pointerup',up);root.replaceChildren();root.classList.remove('qlp');} };
}
