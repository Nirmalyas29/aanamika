import { discountPercent } from '../utils/format.js';

const text = (p) => `${p.title} ${p.fabric} ${p.weave} ${p.category}`;
const match = (re) => (products) => products.filter((p) => re.test(text(p)));

/** Landing-page collections. `pick` turns the catalogue into this collection's products. */
/** Title and description of a collection, as written in admin > Site content (falls back to the built-in text). */
export const collectionText = (content, key) => ({
  title: content.collections[`${key}:title`] || COLLECTIONS[key].title,
  sub: content.collections[`${key}:sub`] ?? COLLECTIONS[key].sub
});

export const COLLECTIONS = {
  deals: {
    title: 'Mega Deals: 50% Off & More',
    sub: 'Biggest discounts on handloom, straight from the weaver.',
    tone: 'from-rose-600 to-orange-500',
    pick: (ps) => ps.filter((p) => discountPercent(p) >= 50).sort((a, b) => discountPercent(b) - discountPercent(a))
  },
  'best-sellers': {
    title: 'Best Sellers',
    sub: 'The pieces our customers reorder and recommend.',
    tone: 'from-slate-900 to-blue-900',
    pick: (ps) => ps.filter((p) => p.isBestSeller)
  },
  'new-arrivals': {
    title: 'New Arrivals',
    sub: 'Fresh from the looms this week.',
    tone: 'from-blue-700 to-sky-500',
    pick: (ps) => [...ps].reverse().slice(0, 24)
  },
  'under-499': { title: 'Under ₹499', sub: 'Small prices, big craftsmanship.', tone: 'from-emerald-600 to-teal-500', pick: (ps) => ps.filter((p) => p.price <= 499) },
  'under-999': { title: 'Under ₹999', sub: 'Everyday handloom at pocket-friendly prices.', tone: 'from-emerald-700 to-lime-500', pick: (ps) => ps.filter((p) => p.price <= 999) },
  'under-1999': { title: 'Under ₹1,999', sub: 'Festive-ready picks without the splurge.', tone: 'from-teal-700 to-cyan-500', pick: (ps) => ps.filter((p) => p.price <= 1999) },
  'silk-mark': { title: 'Silk Mark Certified', sub: 'Government-backed purity assurance on every piece.', tone: 'from-indigo-800 to-violet-600', pick: (ps) => ps.filter((p) => p.silkMark) },
  wedding: { title: 'Wedding Shop', sub: 'Silks, zari and bridal jewellery for the big day.', tone: 'from-rose-800 to-amber-500', pick: match(/silk|banarasi|lehenga|sherwani|bridal|kundan|zari|paithani|baluchari|temple/i) },
  festive: { title: 'Festive Edit', sub: 'Kurta sets, brocades and statement dupattas.', tone: 'from-fuchsia-700 to-orange-500', pick: match(/festive|anarkali|sharara|brocade|gota|jacquard|kurta|lehenga/i) },
  summer: { title: 'Summer Cotton Edit', sub: 'Breathable cottons, linens and mulmuls.', tone: 'from-sky-600 to-emerald-400', pick: match(/cotton|linen|mulmul|khadi|muslin|tant|chikankari|ikat|block/i) },
  winter: { title: 'Winter Warmers', sub: 'Shawls, stoles and cosy home textiles.', tone: 'from-slate-700 to-blue-500', pick: match(/wool|shawl|pashmina|stole|kani|blanket|dohar|quilt/i) },
  gifting: {
    title: 'Gifting Under ₹1,499',
    sub: 'Thoughtful gifts for every occasion.',
    tone: 'from-pink-600 to-purple-600',
    pick: (ps) => ps.filter((p) => p.price <= 1499 && /Shawls|Home|Jewellery/.test(p.category))
  }
};
