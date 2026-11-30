import { useEffect, useState } from 'react';

const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

export function navigate(path) {
  if (path !== window.location.pathname) {
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  scrollTop();
}

export const productPath = (product) => `/product/${product.slug}`;

const STATIC = { '/': 'home', '/shop': 'shop', '/cart': 'cart', '/checkout': 'checkout', '/offers': 'offers', '/wishlist': 'wishlist' };
const DYNAMIC = [
  [/^\/product\/([^/]+)\/?$/, 'product'],
  [/^\/category\/([^/]+)\/?$/, 'category'],
  [/^\/collection\/([^/]+)\/?$/, 'collection']
];

/** { name, param, slug (product pages), isHome } for the current address. */
export function useRoute() {
  const [path, setPath] = useState(() => {
    // Keep old "#product/<slug>" links working.
    const { hash } = window.location;
    if (hash.startsWith('#product/')) window.history.replaceState(null, '', `/product/${hash.slice(9)}`);
    return window.location.pathname;
  });
  useEffect(() => {
    const onChange = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onChange);
    return () => window.removeEventListener('popstate', onChange);
  }, []);
  const clean = path.length > 1 ? path.replace(/\/$/, '') : path;
  let name = STATIC[clean] ?? 'notfound';
  let param = null;
  for (const [re, routeName] of DYNAMIC) {
    const m = clean.match(re);
    if (m) {
      try {
        [name, param] = [routeName, decodeURIComponent(m[1])];
      } catch {
        [name, param] = ['notfound', null]; // malformed % sequence in the address
      }
    }
  }
  return { name, param, slug: name === 'product' ? param : null, isHome: name === 'home' };
}
