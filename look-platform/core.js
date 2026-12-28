export const MODES = ['orbit', 'atelier', 'blend'];
export function normalizeIndex(index, length) { return length ? ((index % length) + length) % length : 0; }
export function ringPosition(index, active, count, radius = 36) {
  const angle = (index - active) * Math.PI * 2 / count + Math.PI / 2;
  const depth = (Math.sin(angle) + 1) / 2;
  return { x: 50 + Math.cos(angle) * radius, y: 30 + depth * 44, scale: .48 + depth * .52, depth };
}
export function validateConfig(config) {
  if (!config || !Array.isArray(config.looks) || !config.looks.length) throw new Error('Provide at least one look.');
  if (config.mode && !MODES.includes(config.mode)) throw new Error('Unknown mode.');
  const ids = new Set();
  for (const look of config.looks) {
    if (!look.id || ids.has(look.id)) throw new Error('Look IDs must be unique.');
    ids.add(look.id);
    if (!look.title || !look.image || !Array.isArray(look.products)) throw new Error('Each look needs title, image and products.');
    for (const item of look.products) if (!item.id || !item.title || !item.image) throw new Error('Each product needs id, title and image.');
  }
  return config;
}
export function safeImage(value) {
  return typeof value === 'string' && (/^(https?:\/\/|data:image\/(png|jpeg|webp|gif);base64,|\.?\.?\/)/i.test(value) || /^[\w-]+\//.test(value)) ? value : '';
}
