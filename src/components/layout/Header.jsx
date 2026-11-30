import React, { useState } from 'react';
import { LuSearch as Search, LuShoppingBag as ShoppingBag, LuHeart as Heart, LuMapPin as MapPin, LuX as X, LuPackage as Package } from 'react-icons/lu';
import BrandLogo from '../common/BrandLogo.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { navigate, useRoute } from '../../hooks/useRoute.js';
import { categoryCounts, filterProducts, slugOf } from '../../utils/catalog.js';
import { pincodeInfo } from '../../data/pincodes.js';
import { useFilters, DEFAULT_FILTERS } from '../../context/FilterContext.jsx';
import { productPath } from '../../hooks/useRoute.js';

export default function Header() {
  const { products, totals, wishlist, orders, pincode } = useShop();
  const { openModal } = useUI();
  const { filters, setFilter, browse } = useFilters();
  const { name } = useRoute();
  const isShop = name === 'shop';
  const [focus, setFocus] = useState(false);
  const suggestions = filters.search.trim().length > 1 ? filterProducts(products, { ...DEFAULT_FILTERS, search: filters.search }, []).slice(0, 6) : [];
  const categories = categoryCounts(products);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap md:flex-nowrap items-center justify-between gap-3 lg:gap-6">
        {/* Logo */}
        <button onClick={() => browse()} className="text-left shrink-0 focus:outline-none">
          <BrandLogo />
        </button>

        {/* Pincode Selector */}
        <button
          onClick={() => openModal('pincode')}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-blue-400 bg-slate-50/70 text-left transition shrink-0"
        >
          <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
          <div className="leading-tight">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Deliver to {pincode}
            </div>
            <div className="text-xs font-bold text-slate-900 truncate max-w-[140px]">
              {pincodeInfo(pincode).city}
            </div>
          </div>
        </button>

        {/* Predictive Search Bar */}
        <div className="order-last w-full md:order-none md:w-auto md:flex-1 min-w-0 relative">
          <div className="flex items-center bg-slate-100 focus-within:bg-white border border-slate-200 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 rounded-xl overflow-hidden transition">
            <Search className="w-4 h-4 text-slate-400 ml-3.5 shrink-0" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => {
                setFilter('search', e.target.value);
                if (!isShop) navigate('/shop');
              }}
              placeholder="Search Silk Mark Banarasi, Dhakai Jamdani, Nakshi Kantha, Kurtas..."
              aria-label="Search products"
              onFocus={() => setFocus(true)}
              onBlur={() => setTimeout(() => setFocus(false), 150)}
              className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
            />
            {filters.search && (
              <button
                onClick={() => setFilter('search', '')}
                className="p-1.5 text-slate-400 hover:text-slate-600 mr-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => {
                navigate('/shop');
                setTimeout(() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' }), 50);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 transition shrink-0"
            >
              Search
            </button>
          </div>
          {focus && suggestions.length > 0 && (
            <ul className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-50">
              {suggestions.map((p) => (
                <li key={p.id}><button onMouseDown={() => navigate(productPath(p))} className="w-full text-left px-4 py-2 text-xs hover:bg-slate-50 flex justify-between gap-3"><span className="truncate font-semibold">{p.title}</span><span className="text-slate-400 shrink-0">{p.category}</span></button></li>
              ))}
            </ul>
          )}
        </div>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            onClick={() => openModal('track')}
            className="hidden xl:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
          >
            <Package className="w-4 h-4 text-blue-600" />
            <span>Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => navigate('/wishlist')}
            className="relative p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition"
            title="Saved Wishlist"
          >
            <Heart className={`w-5 h-5 ${wishlist.length ? 'fill-rose-500 text-rose-500' : ''}`} />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => openModal('bag')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-sm transition"
          >
            <ShoppingBag className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Cart</span>
            <span className="px-1.5 py-0.5 rounded-md bg-emerald-500 text-slate-950 text-xs font-extrabold">
              {totals.units}
            </span>
          </button>
        </div>
      </div>

      {/* Sub-Navigation Department Strip */}
      <div className="border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar text-xs font-semibold">
          <div className="flex items-center gap-2 shrink-0">
            {categories.map(([cat, count]) => (
              <button
                key={cat}
                onClick={() => (cat === 'All' ? browse({ category: 'All' }) : navigate(`/category/${slugOf(cat)}`))}
                className="px-3 py-1.5 rounded-lg transition whitespace-nowrap text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                {cat} <span className="opacity-75">({count})</span>
              </button>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-3 shrink-0 text-[11px]">
            <button onClick={() => navigate('/collection/deals')} className="px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition">Deals</button>
            <button onClick={() => navigate('/offers')} className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition">Coupons</button>
            <button
              onClick={() => navigate('/collection/under-999')}
              className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition"
            >
              Under ₹999
            </button>
            <button
              onClick={() => navigate('/collection/silk-mark')}
              className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition"
            >
              Silk Mark Certified
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
