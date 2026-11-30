// Search / filter / sort state lives in the URL (#/shop?cat=...&q=...), so any view is shareable.
(function (AN) {
  const { useMemo } = React;

  function useCatalogFilters(products) {
    const { params } = AN.useRoute();
    const list = products || [];
    const filters = {
      q: params.q || '',
      cat: params.cat || 'all',
      garment: params.garment || 'all',
      price: params.price || 'all',
      stock: params.stock === '1',
      sort: params.sort || 'featured',
    };

    const set = (key, value) => {
      const next = Object.assign({}, params);
      const empty = value === '' || value === 'all' || value === false || value === 'featured';
      if (empty) delete next[key];
      else next[key] = value === true ? '1' : value;
      AN.navigate('/shop', next, true);
    };
    const clear = () => AN.navigate('/shop', {}, true);

    const results = useMemo(() => {
      const q = filters.q.trim().toLowerCase();
      const bucket = AN.PRICE_BUCKETS.find((b) => b.id === filters.price);
      const out = list.filter((p) => {
        if (filters.cat !== 'all' && p.category !== filters.cat) return false;
        if (filters.garment !== 'all' && p.garment !== filters.garment) return false;
        if (bucket && !(p.price >= bucket.min && p.price < bucket.max)) return false;
        if (filters.stock && p.availability === 'sold-out') return false;
        if (q) {
          const hay = [p.name, p.nameBn, p.motif, p.garment, p.description]
            .concat(p.tags, p.colors.map((c) => c.name)).join(' ').toLowerCase();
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
      return out.slice().sort(sorters[filters.sort] || sorters.featured);
    }, [list, JSON.stringify(params)]);

    const activeCount = ['q', 'garment', 'price'].filter((k) => filters[k] && filters[k] !== 'all').length + (filters.stock ? 1 : 0);
    return { filters, set, clear, results, activeCount };
  }

  AN.useCatalogFilters = useCatalogFilters;
})(window.AN);
