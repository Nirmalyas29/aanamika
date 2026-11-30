import React from 'react';
import { LuSlidersHorizontal as SlidersHorizontal, LuLayoutGrid as Grid, LuList as List } from 'react-icons/lu';
import { useFilters } from '../../context/FilterContext.jsx';

export default function Toolbar({ count, viewMode, setViewMode, onOpenFilters }) {
  const { filters, setFilter } = useFilters();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-3.5 mb-5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <button
          onClick={() => onOpenFilters()}
          className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Filters</span>
        </button>
        <span className="text-xs sm:text-sm font-bold text-slate-900">
          Showing {count} Handloom Pieces
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <select
          value={filters.sortBy}
          onChange={(e) => setFilter('sortBy', e.target.value)}
          className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 focus:outline-none"
        >
          <option value="featured">Sort: Featured &amp; Best Sellers</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
        </select>

        <div className="hidden sm:flex items-center border border-slate-200 rounded-xl overflow-hidden">
          <button
            onClick={() => setViewMode('grid')}
            className={`btn-flat p-2 ${viewMode === 'grid' ? 'bg-slate-900 text-white' : 'bg-white text-slate-500'}`}
          >
            <Grid className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`btn-flat p-2 ${viewMode === 'list' ? 'bg-slate-900 text-white' : 'bg-white text-slate-500'}`}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
