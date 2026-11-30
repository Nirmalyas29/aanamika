import { HttpError, text } from './http.js';
import { isDataImage, isValidDataImage } from '../../shared/image-data.js';

const PATTERNS = ['banarasi', 'jamdani', 'kantha', 'chanderi', 'linen', 'kani', 'bedcover', 'dupatta'];
const list = (value, max) => (Array.isArray(value) ? value : []).map((v) => text(v, 160)).filter(Boolean).slice(0, max);
const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);

/** Returns a clean product; `existing` keeps its id and link when edited. */
export function validateProduct(input, existing, catalogue) {
  const product = {
    title: text(input.title, 140),
    sku: text(input.sku, 40),
    category: text(input.category, 60),
    fabric: text(input.fabric, 60),
    weave: text(input.weave, 60),
    description: text(input.description, 1200),
    bestSellerRank: text(input.bestSellerRank, 60),
    isBestSeller: input.isBestSeller === true,
    silkMark: input.silkMark === true,
    price: Number(input.price),
    mrp: Number(input.mrp),
    colors: list(input.colors, 12),
    sizes: list(input.sizes, 12),
    highlights: list(input.highlights, 8),
    specs: Object.fromEntries(
      Object.entries(input.specs && typeof input.specs === 'object' ? input.specs : {})
        .slice(0, 10)
        .map(([k, v]) => [text(k, 40), text(v, 160)])
        .filter(([k, v]) => k && v)
    ),
    image: isDataImage(String(input.image ?? '').trim()) ? String(input.image).trim() : text(input.image, 500),
    pattern: PATTERNS.includes(input.pattern) ? input.pattern : 'banarasi',
    palette:
      Array.isArray(input.palette) && input.palette.length === 3 && input.palette.every((c) => /^#[0-9a-f]{6}$/i.test(c))
        ? input.palette
        : ['#1E293B', '#2563EB', '#93C5FD']
  };

  for (const field of ['title', 'sku', 'category', 'fabric', 'weave']) {
    if (!product[field]) throw new HttpError(400, `Please fill in ${field}`);
  }
  if (!Number.isInteger(product.price) || product.price < 1) throw new HttpError(400, 'Price must be a whole number above 0');
  if (!Number.isInteger(product.mrp) || product.mrp < product.price) throw new HttpError(400, 'MRP must be at least the price');
  if (!product.colors.length || !product.sizes.length) throw new HttpError(400, 'Add at least one colour and one size');
  if (isDataImage(product.image)) {
    if (!isValidDataImage(product.image)) throw new HttpError(400, 'Uploaded photo must be a WebP under about 90 KB');
  } else if (product.image && !/^(https:\/\/|\/(?!\/))\S+$/.test(product.image)) {
    throw new HttpError(400, 'Photo must be an https:// link or a /file in the public folder');
  }

  const id = existing?.id ?? `anm-${crypto.randomUUID().slice(0, 8)}`;
  let slug = existing?.slug ?? (slugify(product.title) || id);
  if (!existing && catalogue.some((p) => p.slug === slug)) slug = `${slug}-${id.slice(4)}`;
  return { id, slug, ...product };
}
