import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const root = new URL('./', import.meta.url);
const text = name => readFile(new URL(name, root), 'utf8');
const kit = 'public/qyx-typography/';

test('local font registrations resolve to files and preserve the supplied QYX face', async () => {
  const css = await text(`${kit}styles/fonts.css`);
  const paths = [...css.matchAll(/url\("([^"]+)"\)/g)].map(match => match[1]);
  assert.ok(paths.length > 20);
  for (const path of paths) {
    const bytes = await readFile(new URL(path, new URL(`${kit}styles/fonts.css`, root)));
    assert.ok(bytes.length > 1000, path);
  }
  const qyx = await readFile(new URL(`${kit}public/fonts/qyx-trademark/QYXTrademarkDisplay-SemiBold.ttf`, root));
  assert.equal(createHash('sha256').update(qyx).digest('hex'), '02df7f6713713a32de7c526e1e9dc1b24aa7b63e1c4f895f7234592a6845052b');
  const face = css.match(/@font-face\s*\{[^}]*QYXTrademarkDisplay[^}]*\}/s)?.[0];
  assert.match(face, /font-weight: 600;/);
  assert.match(face, /font-style: normal;/);
  assert.match(face, /font-display: swap;/);
});

test('all rendered entrypoints load one local font system before role overrides', async () => {
  for (const path of ['index.html', 'studio/assets.html', 'look-platform/index.html']) {
    const html = await text(path);
    assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
    assert.equal(html.match(/qyx-typography\/styles\/fonts\.css/g)?.length, 1);
    assert.ok(html.indexOf('fonts.css') < html.indexOf('typography-store.css'));
    assert.match(html, /<body class="[^"]*qyx-ui/);
  }
});

test('signature is editorial copy rather than reconstructed product wordmark', async () => {
  const source = await text('storefront.js');
  assert.match(source, /<h1 class="qyx-trademark qyx-hero">\$\{content.subtitle\}<\/h1>/);
  assert.doesNotMatch(source, /qyx-trademark[^<]*>\$\{content.title\}/);
  const css = await text('typography-store.css');
  assert.match(css, /font: 600 var\(--type-hero\)\/1\.12 var\(--font-trademark\)/);
  assert.match(css, /font-synthesis: none/);
});

test('open-source licenses and proprietary restriction notice are retained', async () => {
  for (const family of ['exo-2', 'orbitron', 'inter', 'jetbrains-mono']) {
    assert.match(await text(`${kit}public/fonts/${family}/LICENSE`), /SIL OPEN FONT LICENSE/i);
  }
  assert.match(await text(`${kit}public/fonts/qyx-trademark/ASSET-NOTICE.txt`), /Confirm authorization for public web embedding/);
});
