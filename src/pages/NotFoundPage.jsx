import React from 'react';
import { useFilters } from '../context/FilterContext.jsx';
import { useContent } from '../context/ContentContext.jsx';

export default function NotFoundPage({ loading }) {
  const { browse } = useFilters();
  const { cart: txt } = useContent().content;
  return (
    <main className="flex-1 flex flex-col items-center justify-center gap-4 py-24 px-4 text-center">
      <p className="text-sm font-bold text-slate-700">{loading ? txt.loadingText : txt.notFoundText}</p>
      {!loading && (
        <button onClick={() => browse()} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">
          {txt.notFoundButton}
        </button>
      )}
    </main>
  );
}
