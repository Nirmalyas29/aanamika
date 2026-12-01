import React, { useMemo, useState } from 'react';
import ProductCard from '../components/catalog/ProductCard.jsx';
import ProductRow from '../components/catalog/ProductRow.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { COLLECTIONS, collectionText, collectionTone } from '../data/collections.js';
import { useContent } from '../context/ContentContext.jsx';
import { fill } from '../utils/fill.js';
import { formatINR } from '../utils/format.js';
import { categoryBySlug, sortProducts, slugOf } from '../utils/catalog.js';
import { navigate } from '../hooks/useRoute.js';

const TONES = ['from-slate-900 to-blue-800', 'from-blue-800 to-blue-600', 'from-slate-800 to-blue-700', 'from-blue-900 to-blue-600'];

/** Category and collection landing pages: banner, fabric tabs, sort tabs, product grid. */
export default function LandingPage({ kind, param }) {
  const { products, loading } = useShop();
  const { content, rules } = useContent();
  const { cardText: t } = content;
  const SORTS = [['featured', t.sortPopular], ['price-asc', t.sortPriceAsc], ['price-desc', t.sortPriceDesc], ['discount', t.sortDiscount]];
  const [tab, setTab] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const page = useMemo(() => {
    if (kind === 'collection') {
      const c = COLLECTIONS[param];
      return c && { ...collectionText(content, param), tone: collectionTone(content, param), items: c.pick(products), key: param };
    }
    const cat = categoryBySlug(products, param);
    const idx = [...new Set(products.map((p) => p.category))].indexOf(cat);
    return cat && { title: cat, sub: fill(content.collections.categorySubtitle, { category: cat.toLowerCase(), freeDelivery: formatINR(rules.freeDeliveryMin) }), tone: TONES[idx % TONES.length], items: products.filter((p) => p.category === cat), key: param };
  }, [kind, param, products, content, rules]);

  if (!page) return <NotFoundPage loading={loading} />;
  const fabrics = ['All', ...new Set(page.items.map((p) => p.fabric))].slice(0, 9);
  const fabricName = (f) => (f === 'All' ? t.allTab : f);
  const shown = sortProducts(page.items.filter((p) => tab === 'All' || p.fabric === tab), sortBy);
  const more = Object.entries(COLLECTIONS).filter(([k]) => !(kind === 'collection' && k === param)).slice(0, 4);

  return (
    <main className="flex-1">
      <section className={`bg-gradient-to-r ${page.tone} text-white`}>
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="text-xs font-bold uppercase tracking-wider text-white/70">{kind === 'category' ? t.categoryTag : t.collectionTag}</div>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">{page.title}</h1>
          <p className="text-sm text-white/90 mt-2 max-w-2xl">{page.sub}</p>
          <div className="mt-3 text-xs font-semibold text-white/80">{fill(t.productsCount, { count: page.items.length })}</div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-3 space-y-3">
          <div role="tablist" aria-label={t.allTab} className="flex gap-2 overflow-x-auto no-scrollbar">
            {fabrics.map((f) => (
              <button key={f} role="tab" aria-selected={tab === f} onClick={() => setTab(f)} className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border ${tab === f ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'}`}>{fabricName(f)}</button>
            ))}
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar text-xs font-bold border-t border-slate-100 pt-2">
            <span className="text-slate-500 py-1 shrink-0">{t.sortBy}</span>
            {SORTS.map(([k, label]) => (
              <button key={k} onClick={() => setSortBy(k)} className={`py-1 whitespace-nowrap border-b-2 ${sortBy === k ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-600'}`}>{label}</button>
            ))}
          </div>
        </div>

        {shown.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-16">{loading ? t.loadingText : t.emptyText}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">{shown.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        )}

        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {more.map(([k, c]) => (
            <button key={k} onClick={() => navigate(`/collection/${k}`)} className={`rounded-xl bg-gradient-to-r ${collectionTone(content, k)} text-white p-4 text-left`}>
              <div className="text-sm font-extrabold">{collectionText(content, k).title}</div><div className="text-[11px] text-white/80 mt-1 line-clamp-2">{collectionText(content, k).sub}</div>
            </button>
          ))}
        </section>
        {kind === 'category' && <ProductRow title={t.bestAcrossTitle} products={products.filter((p) => p.isBestSeller && p.category !== page.title)} to="/collection/best-sellers" />}
      </div>
    </main>
  );
}
export { slugOf };
