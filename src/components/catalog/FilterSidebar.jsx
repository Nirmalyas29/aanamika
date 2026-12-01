import React from 'react';
import {
  LuSlidersHorizontal as SlidersHorizontal,
  LuX as X,
  LuChevronLeft as ChevronLeft,
  LuChevronRight as ChevronRight,
} from 'react-icons/lu';
import { useFilters } from '../../context/FilterContext.jsx';
import { formatINR } from '../../utils/format.js';

export default function FilterSidebar() {
  const {
    filters,
    setFilter,
    reset,
    filtersOpen,
    setFiltersOpen,
    sidebarCollapsed,
    toggleSidebar,
  } = useFilters();

  const open = filtersOpen;
  const collapsed = sidebarCollapsed;

  return (
    <>
    {/* Small screens: edge tab that slides the filter panel open, on every tab/page. */}
    {!open && (
      <button
        type="button"
        onClick={() => setFiltersOpen(true)}
        className="lg:hidden fixed left-0 top-1/2 -translate-y-1/2 z-40 flex items-center gap-1 pl-1 pr-2 py-3 rounded-r-xl bg-white border border-l-0 border-slate-200 shadow-md text-slate-700 text-[11px] font-bold"
        aria-label="Open filters"
        title="Open filters"
      >
        <ChevronRight className="w-4 h-4" />
        <span style={{ writingMode: 'vertical-rl' }}>Filters</span>
      </button>
    )}
    <aside
      className={`
        ${open ? 'fixed inset-0 z-[60] bg-white p-5 overflow-y-auto' : 'hidden'}
        lg:block lg:relative shrink-0
        ${collapsed ? 'lg:w-10' : 'lg:w-64'}
      `}
      aria-label="Left sidebar"
    >
      {/* Desktop: toggle stays pinned while scrolling, so the panel can be shrunk or slid back open on every tab. */}
      <div className="hidden lg:block absolute inset-y-0 right-1 w-7 z-20 pointer-events-none">
        <div className="sticky top-36 pt-3 pointer-events-auto">
          <button
            type="button"
            onClick={toggleSidebar}
            className="
              flex items-center justify-center
              w-7 h-7 rounded-md
              bg-white border border-slate-200 shadow-sm
              text-slate-600 hover:text-slate-900 hover:bg-slate-50
            "
            aria-label={collapsed ? 'Open left sidebar' : 'Close left sidebar'}
            title={collapsed ? 'Open left sidebar' : 'Close left sidebar'}
            aria-expanded={!collapsed}
            aria-controls="left-sidebar-content"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div
        id="left-sidebar-content"
        className={`
          ${collapsed ? 'lg:hidden' : ''}
          bg-white lg:rounded-2xl lg:border lg:border-slate-200 lg:p-4 space-y-5 lg:sticky lg:top-32
          pr-8
        `}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900">
            <SlidersHorizontal className="w-4 h-4 text-blue-600" />
            <span>Filters</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={reset} className="text-xs text-blue-600 hover:underline font-semibold">
              Reset
            </button>
            {open && (
              <button onClick={() => setFiltersOpen(false)} className="p-1">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Price Slider */}
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
            <span>Max Budget</span>
            <span className="text-blue-600">{formatINR(filters.maxPrice)}</span>
          </div>
          <input
            type="range"
            min={800}
            max={8000}
            step={200}
            value={filters.maxPrice}
            onChange={(e) => setFilter('maxPrice', Number(e.target.value))}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>₹800</span>
            <span>₹4,000</span>
            <span>₹8,000+</span>
          </div>
        </div>

        {/* Quality & Authenticity Toggles */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <div className="text-xs font-bold text-slate-700">Assurance &amp; Badges</div>
          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.onlyBestSellers}
              onChange={(e) => setFilter('onlyBestSellers', e.target.checked)}
              className="rounded accent-blue-600"
            />
            <span>Best Sellers Only</span>
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.onlySilkMark}
              onChange={(e) => setFilter('onlySilkMark', e.target.checked)}
              className="rounded accent-blue-600"
            />
            <span>Silk Mark Certified</span>
          </label>
        </div>

        {/* Saved items */}
        <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer pt-2 border-t border-slate-100">
          <input
            type="checkbox"
            checked={filters.onlyWishlist}
            onChange={(e) => setFilter('onlyWishlist', e.target.checked)}
            className="rounded accent-blue-600"
          />
          <span>Saved Items Only</span>
        </label>
      </div>
    </aside>
    </>
  );
}
