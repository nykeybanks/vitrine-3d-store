# 1. Run the platform step by step

## Prerequisites
Python 3 for a static development server. Node.js 20+ for tests. No package install or build pipeline is needed. Do not open ES modules using file://.

## Steps
1. Extract the ZIP to a normal directory.
2. Open a terminal in `source/` (the folder containing index.html, data.js and look-platform/).
3. Run `python3 -m http.server 8765`.
4. Open `http://localhost:8765/look-platform/`.
5. Choose A · Orbit, B · Atelier or Blend using the layout buttons.
6. Drag horizontally or focus the stage and press Left/Right to change looks. Click a back look to bring it forward; click the active look or View this look to expand details.
7. Click a numbered hotspot to focus its associated product row. Click a product row to invoke the host callback/event. The QYX demo opens the selected product through the existing storefront product panel; it does not navigate to a checkout.
8. Save a look; refresh to check this demo's local saved-look persistence.
9. Open `/` and use the Look Platform link to check the QYXstore entry point.
10. Stop the server with Ctrl+C.

## Demo limitations
The standalone route demonstrates the component; it does not automatically mutate the existing QYXstore demo bag or saved-product schema. Follow the host integration guide to opt into those callbacks. The eight product combinations need merchandising approval. Original images are embedded in media.js; remote font loading requires internet. A system-font fallback remains available.

## Failure recovery
Blank page: use an HTTP server and check relative import paths. Missing products: keep data.js and media.js beside look-platform's parent, or replace qyx-config.js with your own local data. Missing fonts: permit Google Fonts or self-host licensed font files. No saved persistence: storage may be blocked; the UI continues in memory. Port busy: use a different port.

