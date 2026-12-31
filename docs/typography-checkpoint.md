# QYXstore typography checkpoint — 31 December 2026

## Release status: ownership confirmed; preview verification pending

### Earlier findings and current status

1. **Ownership gate resolved by owner confirmation.** On 31 December 2026, the requester confirmed ownership of QYXTrademarkDisplay after being asked for permission to publish the font with this website. Publication for this requested PR and preview proceeds on that representation, not an independent legal determination. The static 600 TTF remains byte-preserved and proprietary; no general redistribution license is granted.
2. **The existing immersive-room signage does not meet the kit's original-artwork-only rule.** `app.js` still draws `QYXSTORE` into a canvas with `createWallSignTexture` and the old Archivo font declaration. That pre-existing behavior was not changed by this DOM typography update. The visible HTML masthead retains the existing supplied image unmodified. A separate sign-artwork correction and 3D review are needed before certifying the entire brand experience against the kit.

### Open verification and rights questions

- This is not a complete legal, WCAG or cross-browser compliance certification. The repository's pre-existing `SOURCE-NOTICE.md` also records unresolved upstream source/imagery rights; this work grants no new rights.
- Live Vercel preview behavior, HTTP font MIME/cache headers, the real external CDN/background availability, production routing, complete keyboard/screen-reader behavior, all contrast pairs and 3D rendering remain unverified.
- The enlarged-text check uses a 200% root font size, not browser zoom. The reduced-motion check exercises the search flow with the preference enabled, not all animation paths.
- The supplied preview's translations cover sample EN/FR/ES text only. The application itself was not translated or tested with every possible localized product title.

## Source checkpoint

Local branch: `feat/qyx-typography-checkpoint`, based on `956e2d43d881b17e2fcc63bc10cd153906ad6d4d` from `feat/reusable-look-platform`.

The live project was observed serving an earlier promoted revision `9c0e22e8fb01f485e598f2388968b7a56d47be37` from that branch, not `main`. This change builds on that branch's latest host-navigation corrections and targets it as a stacked PR rather than the older `main` layout. No production promotion is included. Existing upstream PRs are not modified.

## Implemented section mapping

| Surface | Family and treatment |
| --- | --- |
| QYXstore, QYXwear and QYXgear signature statements | QYXTrademarkDisplay, real static normal 600; campaign copy rather than a recreated logo |
| Collection names, product/panel headings, studio headings, Look Platform headings | Orbitron Variable, predominantly normal 600 |
| Product context, promotional descriptions, studio explanations, look descriptions | Exo 2 Variable, normal 400, 16px with 1.65 line height |
| Navigation, search/filter fields, buttons, prices, statuses, disclaimers | Inter Variable; numeric prices retain tabular-figure styling |
| Studio job IDs, file references and code | JetBrains Mono Variable, normal 400 with wrapping |
| HTML masthead brand image | Existing original asset, unchanged |

The kit's installer was used with its intentional nested `public` layout. All five actual font families are local, licenses and the proprietary notice are retained, Google Fonts links are removed from all three HTML entrypoints and synthesis is disabled. Font binaries were not converted, renamed, reweighted or modified. Existing theme colors and product imagery remain unchanged.

The hero uses flowing layout to let signature statements wrap without colliding with product compositions. The header reserves separate Search and Bag hit areas; the Look Platform link relocates at tablet widths. Mobile filters wrap, controls use the responsive type token and catalog fields stack.

## Verified locally

- Extracted the uploaded ZIP and opened its `preview/index.html` in Chromium.
- All 24 supplied font-file checksums matched its source manifest, including the proprietary TTF's SHA-256 `02df7f6713713a32de7c526e1e9dc1b24aa7b63e1c4f895f7234592a6845052b`.
- Five font families returned actual loaded FontFace objects, with the delivered static/variable weight declarations, in both the kit specimen and the integrated storefront.
- Kit specimen: 1440, 768, 390 and 320px widths, each with EN/FR/ES sample text, no measured document/signature horizontal overflow. All 15 edition selectors exercised at 320px; sample detail and refresh controls worked. No fresh exhaustive contrast audit was performed.
- Integrated storefront: all three scenes at all four widths; signatures use normal 600 and fit measured text boxes. Search for `quarter zip` returned five pieces. Verified collection/product heading roles, Inter input/price roles, saved-item toggling, confirmed asynchronous demo-bag additions, keyboard product dismissal and bag display at each width.
- Studio at 320px: checked Orbitron heading, Exo 2 explanation and JetBrains Mono job ID computed styles. Look Platform at 320px: layout selection, Next, Save, Inter control and no document overflow.
- At 320px with 200% root text sizing and reduced motion: signature/document widths fit and keyboard search opens. With font-request blocking configured: headline remained present and document width fit; this visibility check is not a complete cold-cache fallback audit.
- All 24 Node tests pass, including four added font/integration checks. Syntax checks pass for app, data, textures, storefront and Look Platform modules. `git diff --check` passes. No build step exists for this static app.

## Test environment boundaries

Chromium ran locally, with WebGL disabled to isolate DOM typography and exercise the existing 2D fallback. Exact existing CDN script versions (Three.js 0.170.0 and GSAP 3.12.7) were fulfilled from isolated npm copies in the test harness, without changing application dependencies. External requests were blocked; remote scenery could therefore use existing procedural fallbacks. This is not evidence of deployed-network or 3D correctness.

Initial checks identified a tablet Search/Bag overlap, now corrected and rerun. The test sequence was adjusted to wait for the asynchronous bag-confirmation state and to dismiss a scrolled product panel using the supported Escape key. The test does not certify pointer access to the Close control after arbitrary panel scrolling.

## Preview checkpoint

Publish the typography PR against `feat/reusable-look-platform`, then verify its exact READY preview at desktop and mobile sizes. Resolve the outstanding original-artwork signage requirement before a full-brand-compliance claim. Production promotion remains a separate release decision. Deployed verification evidence is recorded in the PR body; the local checks above do not substitute for it.
