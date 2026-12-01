import React, { useRef } from 'react';
import { LuChevronLeft as Left, LuChevronRight as Right } from 'react-icons/lu';
import ProductCard from './ProductCard.jsx';
import { navigate } from '../../hooks/useRoute.js';
import { useContent } from '../../context/ContentContext.jsx';

/** Horizontal scrolling shelf of product cards, like Amazon / Flipkart / Meesho rows. */
export default function ProductRow({ title, subtitle, products, to, right }) {
  const ref = useRef(null);
  const { home } = useContent().content;
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * 520, behavior: 'smooth' });
  if (!products.length) return null;
  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">{title}</h2>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {right}
          {to && <button onClick={() => navigate(to)} className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700">{home.viewAllLabel}</button>}
          <button onClick={() => scroll(-1)} aria-label="Scroll left" className="hidden sm:block p-1.5 rounded-full border border-slate-200 hover:bg-slate-100"><Left className="w-4 h-4" /></button>
          <button onClick={() => scroll(1)} aria-label="Scroll right" className="hidden sm:block p-1.5 rounded-full border border-slate-200 hover:bg-slate-100"><Right className="w-4 h-4" /></button>
        </div>
      </div>
      <div ref={ref} className="flex gap-4 overflow-x-auto no-scrollbar snap-x pb-1">
        {products.slice(0, 12).map((p) => (
          <div key={p.id} className="w-[230px] shrink-0 snap-start grid"><ProductCard product={p} /></div>
        ))}
      </div>
    </section>
  );
}
