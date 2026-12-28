# 6. Tests, QA and release checklist

## Local
1. Run `node --test *.test.mjs` at repository root.
2. Check module syntax with `node --check --input-type=module < look-platform/platform.js`.
3. Serve the root over HTTP and open `/look-platform/`.
4. Check all three modes at 390×844 and 1280×800.
5. Verify rotation buttons, drag threshold, keyboard rotation and wraparound.
6. Open/close details, focus hotspots, select product rows and save/unsave.
7. Reload and confirm saved state; test disabled storage and persistSaved:false.
8. Test one look, empty data rejection, duplicate IDs rejection and missing images.
9. Mount/destroy/remount and test two independent roots with separate storage keys.
10. Check reduced motion and keyboard-only navigation.

## Integration
Check existing QYXstore header, room entry, catalog, search, demo bag and back link. The platform's suggested combinations must not be presented as verified outfit matching. Preserve pricing and demo limitations. Confirm no fal job is triggered by loading or switching modes.

## Release
Open a PR against the intended application branch. Verify the exact READY preview head, not an older branch alias. Compare source revision and browser evidence. Do not assume merging into QYXstore changes production: last observed production branch setting was main. Inspect live configuration first. Production promotion requires a separate authorized release decision.

## Performance
Current implementation rerenders its component tree on interactions and renders all looks. Recommended range is 3–8 looks per ring; large catalogs should be paginated upstream. QYX media.js contains the full embedded catalog, so the example is heavier than a production CDN catalog adapter. For reuse provide only the needed look/product images. This is a functional reusable component, not a fully benchmarked commerce platform.

## Evidence
See VERIFICATION.md in the ZIP root for actual checks performed and unresolved limitations. Do not interpret this checklist as proof those checks were run.

