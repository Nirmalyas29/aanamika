/** Slider bounds taken from the real product prices, so they follow whatever the admin panel sets. */
export function priceRange(products) {
  const prices = products.map((p) => Number(p.price)).filter((n) => Number.isFinite(n) && n >= 0);
  if (!prices.length) return null;
  const lo = Math.min(...prices);
  const hi = Math.max(...prices);
  const raw = (hi - lo) / 30;
  const step = raw <= 25 ? 10 : raw <= 75 ? 50 : raw <= 150 ? 100 : raw <= 350 ? 250 : 500;
  const min = Math.floor(lo / step) * step;
  const max = Math.max(Math.ceil(hi / step) * step, min + step);
  return { min, max, step };
}
