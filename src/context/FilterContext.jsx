import React, { createContext, useContext, useState } from 'react';
import { navigate } from '../hooks/useRoute.js';

const FilterContext = createContext(null);
export const useFilters = () => useContext(FilterContext);

export const DEFAULT_FILTERS = {
  search: '',
  category: 'All',
  maxPrice: 8000,
  onlySilkMark: false,
  onlyBestSellers: false,
  onlyWishlist: false,
  sortBy: 'featured'
};

export function FilterProvider({ children }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const setFilter = (key, value) => setFilters((f) => ({ ...f, [key]: value }));
  const reset = () => setFilters(DEFAULT_FILTERS);
  /** Open the storefront with a fresh set of filters. */
  const browse = (patch = {}) => {
    setFilters({ ...DEFAULT_FILTERS, ...patch });
    navigate(Object.keys(patch).length ? '/shop' : '/');
  };
  return <FilterContext.Provider value={{ filters, setFilter, reset, browse }}>{children}</FilterContext.Provider>;
}
