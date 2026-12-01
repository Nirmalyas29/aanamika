export const formatINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

export const formatDateTime = (iso) =>
  new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });

export const discountPercent = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

// Stable "social proof" numbers derived from the product id, so cards never flicker.
const hash = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const ratingOf = (p) => (3.8 + (hash(p.id) % 12) / 10).toFixed(1);
export const reviewCountOf = (p) => 40 + (hash(`${p.id}r`) % 2400);
export const stockLeft = (p) => {
  const n = hash(`${p.id}s`) % 14;
  return n < 5 ? n + 2 : null;
};
