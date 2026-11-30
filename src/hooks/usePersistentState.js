import { useEffect, useState } from 'react';

/** State saved in this browser only (bag, wishlist, own order history). */
export function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      return Array.isArray(fallback) && !Array.isArray(stored) ? fallback : (stored ?? fallback);
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage can be blocked; the app still works
    }
  }, [key, value]);
  return [value, setValue];
}
