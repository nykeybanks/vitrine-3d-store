// The supplied studio originals are 420px; cutouts are 196px and thumbnails 168px.
// Prefer the best supplied source for 2D viewing; keep cutouts for the 3D room.
export function displayImage(product) {
  return product.gallery?.[1] || product.image;
}

export function displayGallery(product) {
  return [...new Set([displayImage(product), ...(product.gallery || [product.image])])];
}
