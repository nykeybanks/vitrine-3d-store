# 3. Reuse in another build

## Plain HTML / static site
1. Copy platform.js, core.js and platform.css into a dedicated component folder.
2. Do **not** copy qyx-config.js unless you also want its QYX data.js/media.js dependencies.
3. Create an empty `<div id="looks"></div>` and a stylesheet link to platform.css.
4. Import mountLookPlatform from a type=module script.
5. Supply your own looks array using the documented contract.
6. Override scoped CSS tokens on your mount root.
7. Wire product and optional bag callbacks to the host.
8. Call destroy before removing the component or remounting it.

The core component does not import Three.js, GSAP, QYX catalog data or any framework. Google Fonts are loaded by the example page, not the component. Your host decides whether to load fonts.

## React client wrapper
```jsx
'use client';
import { useEffect, useRef } from 'react';
import { mountLookPlatform } from './look-platform/platform.js';
import './look-platform/platform.css';
export function LookPlatform({ config }) {
  const root = useRef(null);
  useEffect(() => {
    const controller = mountLookPlatform(root.current, config);
    return () => controller.destroy();
  }, [config]);
  return <div ref={root} />;
}
```
Keep config stable with useMemo; a new config reference destroys/remounts the widget and resets its active selection. DOM construction uses browser APIs, so mount only on the client. Import global CSS in the location required by your host framework. This wrapper is a documented adapter, not a separately tested React package.

## Multiple instances
Use a separate root and storageKey for each. Controllers are independent. Do not mount twice on the same root without destroying the first instance. Each instance registers a pointerup listener and removes it on destroy. Scope event listeners to the relevant root.

## Paths and publishing
Serve over HTTP, preserve module-relative imports and confirm asset paths under your base URL. The QYX demo's Back to QYXstore link is root-relative; change it on subpath deployments. The core library has no root-relative asset assumptions. If moving the standalone demo, adjust qyx-config's `../data.js` import or replace it entirely.

## Package boundary
Copying the three core files is the supported no-build distribution. There is no npm release, TypeScript declaration bundle or semver guarantee. Vendor a known revision, keep a changelog and run your own host tests before upgrading. Separate reusable code from brand-owned images and logos in redistribution.

