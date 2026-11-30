export function categoryCounts(products) {
  const counts = { All: products.length };
  products.forEach((p) => (counts[p.category] = (counts[p.category] || 0) + 1));
  return Object.entries(counts);
}

const off = (p) => (p.mrp - p.price) / p.mrp;
const SORTS = {
  featured: (a, b) => Number(b.isBestSeller) - Number(a.isBestSeller),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  discount: (a, b) => off(b) - off(a)
};

export function filterProducts(products, f, wishlist) {
  const query = f.search.trim().toLowerCase();
  return products
    .filter(
      (p) =>
        (f.category === 'All' || p.category === f.category) &&
        // the slider's top position means "8,000 and above"
        (f.maxPrice >= 8000 || p.price <= f.maxPrice) &&
        (!f.onlySilkMark || p.silkMark) &&
        (!f.onlyBestSellers || p.isBestSeller) &&
        (!f.onlyWishlist || wishlist.includes(p.id)) &&
        (!query || `${p.title} ${p.category} ${p.fabric} ${p.weave} ${p.sku}`.toLowerCase().includes(query))
    )
    .sort(SORTS[f.sortBy]);
}
