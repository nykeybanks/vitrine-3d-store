# QYXstore

An interactive QYXstore-branded 3D boutique concept, adapted from [Vitrine](https://github.com/smshaown/vitrine-3d-store) by [smshaown](https://github.com/smshaown).

## Run locally

From this directory:

```sh
python3 -m http.server 8765
```

Open `http://localhost:8765`. No build step is required. An internet connection is needed for Three.js, GSAP and Google Fonts, which are loaded from their original external providers.

## Included

- QYXstore masthead, favicon, metadata and illuminated 3D wall signage.
- Charcoal feature wall and warm gold fixtures.
- Original room navigation, product drawers, variants, galleries and shopping-bag animation.
- Original sample products and images, with QYX-prefixed product names.
- Original responsive styles, reduced-motion behavior and 2D fallback implementation.

## Demo only

Products, prices, materials, stock and purchase options are sample data, not a verified QYX catalog. The shopping bag is an in-memory counter, resets on reload, and does not store orders. There is no checkout, payment processing, inventory service or backend. Replace the sample catalog in `data.js` and images in `img/` before a commercial launch.

## Checks

With Node.js 20 or newer:

```sh
node --test tests/brand.test.mjs
node --check --input-type=module < app.js
node --check --input-type=module < data.js
node --check --input-type=module < textures.js
```

These checks cover branding, DOM hooks, catalog structure and local image paths, not rendered 3D behavior. This package has not been deployed or browser-verified.

## Source and rights

See `SOURCE-NOTICE.md`. No license file was present in the inspected upstream revision. Public source availability does not itself grant commercial redistribution rights. Confirm permission for the source and bundled imagery with the original author before publishing. No new license is granted for upstream material by this adaptation.
