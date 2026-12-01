import React, { createContext, useContext, useState } from 'react';
import { navigate } from '../hooks/useRoute.js';

const FilterContext = createContext(null);
export const useFilters = () => useContext(FilterContext);

export const DEFAULT_FILTERS = {
  search: '',
  category: 'All',
  maxPrice: null, // null = no price limit
  onlySilkMark: false,
  onlyBestSellers: false,
  onlyWishlist: false,
  sortBy: 'featured'
};

export function FilterProvider({ children }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try { return localStorage.getItem('aanamika:sidebar-collapsed') === '1'; } catch { return false; }
  });
  const toggleSidebar = () => setSidebarCollapsed((v) => {
    const next = !v;
    try { localStorage.setItem('aanamika:sidebar-collapsed', next ? '1' : '0'); } catch {}
    return next;
  });
  const setFilter = (key, value) => setFilters((f) => ({ ...f, [key]: value }));
  const reset = () => setFilters(DEFAULT_FILTERS);
  /** Open the storefront with a fresh set of filters. */
  const browse = (patch = {}) => {
    setFilters({ ...DEFAULT_FILTERS, ...patch });
    navigate(Object.keys(patch).length ? '/shop' : '/');
  };
  return <FilterContext.Provider value={{ filters, setFilter, reset, browse, filtersOpen, setFiltersOpen, sidebarCollapsed, toggleSidebar }}>{children}</FilterContext.Provider>;
}
