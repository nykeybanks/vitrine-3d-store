# 5. Catalog, saved state and demo-bag adapters

The platform intentionally avoids forcing one store schema on another project.

## Product detail integration
```js
const api = mountLookPlatform(root, {
  ...config,
  onProduct(product, look) {
    const index = store.items.findIndex(item => item.id === product.id);
    if (index >= 0) store.openProduct(index);
  }
});
```
This adapter belongs inside a host scope that actually has access to the store controller. The standalone page does not expose that controller globally; the shipped QYX demo instead uses `../?product=<known-id>` and the existing storefront resolves that ID against its catalog. Alternatively, navigate to a validated product route or open your host dialog. Do not construct navigation URLs from untrusted input without validation.

## Demo bag
1. Keep enableAddLook false until the host adapter exists.
2. Validate each product ID against your canonical catalog.
3. Add one of each selected piece using your host's quantity caps and duplicate handling.
4. Persist using the host's existing schema and refresh the host bag display.
5. Announce success only when the host accepts the update; handle callback failures.
6. This is not checkout, inventory reservation, payment or order creation.

```js
onAddLook(look) {
  for (const product of look.products) hostDemoBag.addKnownProduct(product.id, 1);
  hostDemoBag.persist();
  hostDemoBag.render();
}
```
`hostDemoBag` is your adapter, not an object shipped by this component. Do not paste the example without implementing it. Current callback handling is synchronous; for asynchronous work, own loading/error UI in your host before enabling the add button.

## Saved looks vs saved products
The platform stores look IDs under its own storageKey. QYXstore's existing saved collection stores product IDs. These are deliberately separate concepts. To sync them, listen for look:save and map the look's product IDs to your host rules. Decide whether unsaving a look should remove individually saved products; do not silently delete user choices. No account sync is provided.

## QYXstore integration shipped here
A non-invasive Look Platform link opens `/look-platform/` from the existing header. QYXstore home, native catalog and 3D room are retained. The standalone route uses qyx-config.js to translate original SKU media into the reusable contract. Product selection navigates to the existing storefront using a validated product ID query parameter, where the native product panel opens. It does not silently alter the existing store bag.

## Security and paid services
No secrets, provider keys, fal calls or payment handlers belong in the component. No public generation proxy is introduced. Any future server feature needs authentication, input validation, rate/spend controls and explicit user approval. Keep source and imagery permissions separate from technical integration.

