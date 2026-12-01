import React, { useState } from 'react';
import Toolbar from '../components/catalog/Toolbar.jsx';
import ProductCard from '../components/catalog/ProductCard.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { useFilters } from '../context/FilterContext.jsx';
import { filterProducts } from '../utils/catalog.js';
import { useContent } from '../context/ContentContext.jsx';
import { fill } from '../utils/fill.js';

const PAGE = 24;

/** All products with the filter sidebar. */
export default function ShopPage() {
  const { products, loading, wishlist } = useShop();
  const { filters, setFiltersOpen } = useFilters();
  const { shop } = useContent().content;
  const [viewMode, setViewMode] = useState('grid');
  const [limit, setLimit] = useState(PAGE);
  const visible = filterProducts(products, filters, wishlist);

  return (
    <main className="flex-1">
      <section id="catalog" className="max-w-7xl mx-auto px-4 py-8 scroll-mt-32">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <Toolbar count={visible.length} viewMode={viewMode} setViewMode={setViewMode} onOpenFilters={() => setFiltersOpen(true)} />
            {visible.length === 0 && <p className="text-sm text-slate-500 text-center py-16">{loading ? shop.loadingText : shop.emptyText}</p>}
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5' : 'flex flex-col gap-4'}>
              {visible.slice(0, limit).map((product) => <ProductCard key={product.id} product={product} viewMode={viewMode} />)}
            </div>
            {visible.length > limit && (
              <div className="text-center mt-8">
                <button onClick={() => setLimit((n) => n + PAGE)} className="px-8 py-3 rounded-xl border border-slate-300 bg-white font-bold text-sm hover:border-slate-900">{fill(shop.showMoreLabel, { left: visible.length - limit })}</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
