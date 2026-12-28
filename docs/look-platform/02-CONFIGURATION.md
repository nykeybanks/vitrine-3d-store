# 2. Configuration reference

```js
import { mountLookPlatform } from './look-platform/platform.js';
const api = mountLookPlatform(document.querySelector('#looks'), {
  mode: 'blend',
  initialIndex: 0,
  brand: 'YOUR BRAND',
  title: 'Find your next look',
  eyebrow: 'COLLECTION / 01',
  radius: 35,
  persistSaved: true,
  storageKey: 'my-project:look-saves:v1',
  enableAddLook: false,
  disclaimer: 'Editorial combinations · Demo only',
  looks: [{
    id: 'look-01', title: 'Transit', image: './assets/transit.webp',
    collection: 'APPAREL / GEAR', description: 'A curated combination.',
    products: [{ id: 'sku-01', title: 'Zip jacket', image: './assets/jacket.webp',
      subtitle: 'Graphite', priceLabel: 'Price on request', hotspot: { x: 50, y: 30 } }]
  }],
  onProduct(product, look) { console.log(product.id, look.id); },
  onAddLook(look) { /* send known product IDs to your host demo state */ }
});
```

## Options
| Field | Default | Guidance |
|---|---|---|
| looks | required | Nonempty array; unique look IDs; every look needs title, image and products array. |
| mode | orbit | orbit, atelier or blend only. |
| initialIndex | 0 | Integer selection; wraps across look count. |
| brand | QYX | Stage wordmark, plain text. |
| title | The Look Platform | Top heading. |
| eyebrow | QYXSTORE / INTERACTIVE EDIT | Small uppercase context. |
| radius | 35 | Horizontal ring radius in percent. Recommended 25–36; larger values may clip outer items. |
| persistSaved | true | Local browser saved-look IDs; false keeps them in memory only. |
| storageKey | qyx-look-platform:v1 | Use a unique, versioned key per project/instance. |
| enableAddLook | false | Shows an add-look button only when explicitly enabled. Connect onAddLook first. |
| disclaimer | Demo collection… | Keep truthful commercial and pairing limitations. |
| onProduct | undefined | Called when product row is selected. Does not automatically navigate. |
| onAddLook | undefined | Called when enabled add-look control is clicked. No backend/order is created. |

## Product / look contract
Look: id, title, image, products required. collection and description optional. Product: id, title and image required; subtitle, priceLabel and hotspot optional. Images support HTTP(S), relative paths and base64 PNG/JPEG/WebP/GIF data URLs; unsafe URL schemes are rejected to an empty image source. User text is escaped before template rendering. Use controlled image hosts in production and enforce your own CSP.

Hotspot coordinates are percentages of the **focus-image container**, clamped to 10–90. Image letterboxing can shift apparent alignment; tune anchors against actual images at both viewports. They are suggestions only until visually checked. Product selection emits an event; a hotspot focuses the row rather than purchasing anything.

## Controller API
`api.setMode('atelier')`, `api.next()`, `api.previous()`, `api.getState()` and `api.destroy()`. getState returns mode, index, lookId and savedIds. destroy removes registered listeners, generated content and the qlp class. Mount again to apply a new full configuration; no updateConfig API is provided.

## Events
All bubble from the mount root: `look:mode` ({mode}), `look:change` ({look,index,mode}), `look:save` ({look,saved}), `look:product` ({product,look}), `look:add` ({look}). Rotation buttons and controller next/previous emit change; setMode changes layout without emitting mode. Do not assume an initial event is sent. Read getState after mount for initial state.

