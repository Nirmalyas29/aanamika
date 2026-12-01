import React, { useState } from 'react';
import { LuCircleCheck as CheckCircle2 } from 'react-icons/lu';
import Reviews from './Reviews.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import { fill } from '../../utils/fill.js';

export default function ProductTabs({ product, reviews }) {
  const [tab, setTab] = useState('highlights');
  const { product: txt } = useContent().content;

  return (
          <div className="mt-6 bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3 mb-4 overflow-x-auto">
              {[
                ['highlights', txt.highlightsTab],
                ['specs', txt.specsTab],
                ['reviews', fill(txt.reviewsTab, { count: reviews.length })]
              ].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    tab === key
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === 'highlights' && (
              <ul className="grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            {tab === 'specs' && (
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k} className="flex justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="font-bold text-slate-600">{k}</span>
                    <span className="font-semibold text-slate-900">{v}</span>
                  </div>
                ))}
              </div>
            )}

            {tab === 'reviews' && <Reviews productId={product.id} reviews={reviews} />}
    </div>
  );
}
