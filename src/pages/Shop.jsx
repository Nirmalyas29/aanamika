import { useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../services/productService.js';
import { useAsync } from '../hooks/useAsync.js';
import { useCatalogFilters } from '../hooks/useCatalogFilters.js';
import SearchBar from '../components/catalog/SearchBar.jsx';
import SortSelect from '../components/catalog/SortSelect.jsx';
import CategoryTabs from '../components/catalog/CategoryTabs.jsx';
import FilterPanel from '../components/catalog/FilterPanel.jsx';
import ProductGrid from '../components/catalog/ProductGrid.jsx';
import NoCodNotice from '../components/common/NoCodNotice.jsx';
import { Loading, ErrorMsg } from '../components/common/Stateful.jsx';
import { getCategory } from '../data/categories.js';

export default function Shop() {
  const { data, loading, error } = useAsync(fetchProducts);
  const { filters, set, clear, results, activeCount } = useCatalogFilters(data ?? []);
  const [showFilters, setShowFilters] = useState(false);
  const counts = (data ?? []).reduce((a, p) => ({ ...a, [p.category]: (a[p.category] ?? 0) + 1, all: a.all + 1 }), { all: 0 });
  const cat = getCategory(filters.cat);

  return (
    <div className="container-x py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-ink/65"><Link to="/" className="hover:underline">Home</Link> / Collection</nav>
      <h1 className="mt-2 text-5xl font-semibold text-wine-800">{cat ? cat.name : 'All Jamdani'}</h1>
      <p lang="bn" className="text-xl text-gold-600">{cat ? cat.nameBn : 'সব জামদানি'}</p>
      {cat && <p className="mt-3 max-w-2xl text-ink/80">{cat.blurb}</p>}

      <div className="mt-6 space-y-4">
        <CategoryTabs value={filters.cat} onChange={(v) => set('cat', v)} counts={counts} />
        <NoCodNotice compact />
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-[14rem] flex-1"><SearchBar value={filters.q} onChange={(v) => set('q', v)} /></div>
          <SortSelect value={filters.sort} onChange={(v) => set('sort', v)} />
          <button className="btn btn-outline !py-2.5 lg:hidden" aria-expanded={showFilters} onClick={() => setShowFilters((s) => !s)}>
            Filters{activeCount ? ` (${activeCount})` : ''}
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[14rem_1fr]">
        <aside aria-label="Filters" className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
          <FilterPanel filters={filters} set={set} clear={clear} activeCount={activeCount} />
        </aside>
        <section aria-live="polite">
          {loading ? <Loading /> : error ? <ErrorMsg error={error} /> : (
            <>
              <p className="mb-4 text-ink/70">{results.length} piece{results.length !== 1 && 's'}</p>
              <ProductGrid products={results} onReset={clear} />
            </>
          )}
        </section>
      </div>
    </div>
  );
}
