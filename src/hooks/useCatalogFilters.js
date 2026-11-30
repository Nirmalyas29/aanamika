import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRICE_BUCKETS } from '../data/categories.js';

// Filter state lives in the URL, so views are shareable and the same params can be sent to a backend later.
export function useCatalogFilters(products = []) {
  const [sp, setSp] = useSearchParams();
  const filters = {
    q: sp.get('q') || '',
    cat: sp.get('cat') || 'all',
    garment: sp.get('garment') || 'all',
    price: sp.get('price') || 'all',
    stock: sp.get('stock') === '1',
    sort: sp.get('sort') || 'featured',
  };

  const set = (key, value) => {
    const next = new URLSearchParams(sp);
    const empty = value === '' || value === 'all' || value === false || value === 'featured';
    if (empty) next.delete(key);
    else next.set(key, value === true ? '1' : value);
    setSp(next, { replace: true });
  };
  const clear = () => setSp({}, { replace: true });

  const results = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const bucket = PRICE_BUCKETS.find((b) => b.id === filters.price);
    const list = products.filter((p) => {
      if (filters.cat !== 'all' && p.category !== filters.cat) return false;
      if (filters.garment !== 'all' && p.garment !== filters.garment) return false;
      if (bucket && !(p.price >= bucket.min && p.price < bucket.max)) return false;
      if (filters.stock && p.availability === 'sold-out') return false;
      if (q) {
        const hay = [p.name, p.nameBn, p.motif, p.garment, p.description, ...p.tags, ...p.colors.map((c) => c.name)]
          .join(' ').toLowerCase();
        return q.split(/\s+/).every((w) => hay.includes(w));
      }
      return true;
    });
    const sorters = {
      featured: (a, b) => a.featured - b.featured,
      newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name),
    };
    return [...list].sort(sorters[filters.sort] ?? sorters.featured);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, sp]);

  const activeCount = ['q', 'garment', 'price'].filter((k) => filters[k] && filters[k] !== 'all').length + (filters.stock ? 1 : 0);
  return { filters, set, clear, results, activeCount };
}
