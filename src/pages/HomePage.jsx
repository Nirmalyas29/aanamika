import React, { useState } from 'react';
import Hero from '../components/home/Hero.jsx';
import FilterSidebar from '../components/catalog/FilterSidebar.jsx';
import Toolbar from '../components/catalog/Toolbar.jsx';
import ProductCard from '../components/catalog/ProductCard.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { useFilters } from '../context/FilterContext.jsx';
import { filterProducts } from '../utils/catalog.js';

export default function HomePage() {
  const { products, loading, wishlist } = useShop();
  const { filters } = useFilters();
  const [viewMode, setViewMode] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const visible = filterProducts(products, filters, wishlist);

  return (
    <main className="flex-1">
      {products.length > 0 && <Hero />}
      <section id="catalog" className="max-w-7xl mx-auto px-4 py-8 scroll-mt-32">
        <div className="flex flex-col lg:flex-row gap-6">
          <FilterSidebar isOpen={filtersOpen} onClose={() => setFiltersOpen(false)} />
          <div className="flex-1">
            <Toolbar count={visible.length} viewMode={viewMode} setViewMode={setViewMode} onOpenFilters={() => setFiltersOpen(true)} />
            {visible.length === 0 && <p className="text-sm text-slate-500 text-center py-16">{loading ? 'Loading the collection…' : 'No pieces match these filters.'}</p>}
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5' : 'flex flex-col gap-4'}>
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
