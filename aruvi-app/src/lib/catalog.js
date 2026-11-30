// Lookups over the SQLite content, shared by the components.
import { brands, gallery, groups, products } from '../content.js';

export const productById = new Map(products.map((p) => [p.id, p]));
export const groupLabel = Object.fromEntries(groups.map((g) => [g.slug, g.label]));
export const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));
export const brandCount = Object.fromEntries(brands.map((b) => [b.slug, products.filter((p) => p.brandSlug === b.slug).length]));

// What each picture is, so nobody mistakes a representative image for the real pack
export const IMAGE_KIND = { photo: '', representative: 'Representative image', illustration: 'Illustration' };
export const GALLERY_KIND = { shop: 'Our shop', work: 'Our work', banner: 'Shop banner', illustrative: 'Representative' };

export const galleryIndex = (image) => Math.max(0, gallery.findIndex((g) => g.image === image));

export function matches(p, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [p.name, p.brand, p.tamilName, p.description, groupLabel[p.group]]
    .filter(Boolean)
    .some((text) => text.toLowerCase().includes(q));
}
