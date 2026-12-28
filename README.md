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
- Charcoal feature wall, fluted oak wings, gold fixtures and illuminated shelf edges.
- Double-tier clothing rails, expanded displays, stone bench and inlaid floor joints.
- Original room navigation, product drawers, variants, galleries and shopping-bag animation.
- Uploaded QYX collection: 107 SKU entries and 400 WebP images.
- A complete category-filtered collection browser, plus 44 featured pieces in the 3D room.
- Original responsive styles, reduced-motion behavior and 2D fallback implementation.

## Demo only

Product and color names and SKU references come from the uploaded folder names. Prices, sizes, stock and materials were not supplied: prices display as "Price on request", with no fabricated size or stock options. The shopping bag is an in-memory counter, resets on reload, and does not store orders. There is no checkout, payment processing, inventory service or backend. Complete commercial metadata in `data.js` before a commercial launch. Uploaded images are byte-preserving WebP data URLs in `media.js` (keyed by their original archive paths); transparent cutouts are used in the room, thumbnails in the collection browser, and studio/detail images in each product gallery.

## Checks

With Node.js 20 or newer:

```sh
node --test brand.test.mjs
node --check --input-type=module < app.js
node --check --input-type=module < data.js
node --check --input-type=module < textures.js
```

These checks cover branding, DOM hooks, catalog structure and local image paths, not rendered 3D behavior. This package has not been deployed or browser-verified.

## Source and rights

See `SOURCE-NOTICE.md`. No license file was present in the inspected upstream revision. Public source availability does not itself grant commercial redistribution rights. Confirm permission for the source and bundled imagery with the original author before publishing. No new license is granted for upstream material by this adaptation.


## Editorial storefront and fal artwork

The responsive storefront has QYXstore, QYXwear and QYXgear scenes inspired by the supplied graphite/platinum references. Product compositions, logos, category controls and text are native UI layers; the 44-piece interactive room remains available through “Enter the 3D boutique”.

`art-manifest.json` records two environment-only backgrounds generated using fal.ai FLUX Schnell on 2026-12-28. These are served from the returned fal media URLs; if unavailable, the UI uses procedural graphite gradients. Retain generated images on durable first-party storage for long-term archival. No generated products or logos replace the supplied catalog.

Generation was a one-time, explicitly approved preview-build override. Normal Git builds do not run `scripts/generate-art.mjs`. The script requires the `--approved-two-images` flag and server-only `FAL_KEY`, skips all paid calls when a complete generated manifest exists, and never retries inference automatically. The public `/api/studio/generations` endpoint remains disabled. Never add the key to frontend code or commit environment files.

Run all checks with `node --test *.test.mjs`.

## Product image quality

The supplied catalog contains 196×196 transparent cutouts, 168×168 thumbnails and 420×420 studio photos; these are not HD originals. The editorial storefront, collection cards and product details now prefer the byte-preserving 420px studio photos. Editorial photographs are bounded to 210 CSS pixels to avoid enlarging them on 2× displays; 3D cutouts and all gallery views are preserved. Images have intrinsic dimensions and below-the-fold editorial photos load lazily. For genuinely HD product viewing, supply higher-resolution original photography; no fabricated detail or upscaled “HD” claims are introduced.
