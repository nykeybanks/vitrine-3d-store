// Run only through an explicitly approved build-command override, never on page visits.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
if (!process.argv.includes('--approved-two-images')) throw new Error('Explicit two-image approval required.');
const existing = JSON.parse(await readFile('art-manifest.json', 'utf8'));
if (existing.provider === 'fal.ai' && existing.images?.wide && existing.images?.portrait) {
  console.log('QYX artwork already generated; no paid requests submitted.');
  process.exit(0);
}
if (!process.env.FAL_KEY) throw new Error('Server-side fal credential is not configured.');
const shared = 'Photorealistic luxury fashion boutique architectural background only. Monochrome canyon of enormous folded brushed graphite and blackened stainless steel panels, platinum edge reflections, fine subtle champagne architectural lighting. Dark empty center and empty low geometric stone display podiums. Precise premium retail interior, editorial architectural photography. No products, no people, no letters, no text, no logos, no interface. Not a rocky landscape. No wood, no neon.';
const images = {};
for (const [id, width, height, composition] of [
  ['wide', 1280, 720, 'Wide symmetrical composition, open central aisle, hanging display recess on left, low display plinth on right.'],
  ['portrait', 768, 1024, 'Tall symmetrical composition, angular metal wings on both sides framing a central display platform.']
]) {
  const response = await fetch('https://fal.run/fal-ai/flux/schnell', {
    method: 'POST',
    headers: { Authorization: `Key ${process.env.FAL_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: `${shared} ${composition}`, image_size: { width, height }, num_images: 1, num_inference_steps: 4, enable_safety_checker: true, output_format: 'jpeg' }),
    signal: AbortSignal.timeout(120000)
  });
  if (!response.ok) throw new Error(`fal generation ${id} failed with HTTP ${response.status}; not retried.`);
  const result = await response.json();
  const url = result.images?.[0]?.url;
  if (!url || !url.startsWith('https://')) throw new Error('fal did not return a usable image.');
  images[id] = url;
  console.log(`QYX_FAL_RESULT ${JSON.stringify({ id, url })}`);
}
const manifest = { provider: 'fal.ai', model: 'fal-ai/flux/schnell', generatedAt: new Date().toISOString(), images };
await writeFile('art-manifest.json', JSON.stringify(manifest, null, 2));
await mkdir('public/art', { recursive: true });
for (const [id, url] of Object.entries(images)) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not retain ${id} image.`);
  await writeFile(`public/art/${id}.jpg`, Buffer.from(await response.arrayBuffer()));
}
