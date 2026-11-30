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
  const match = path.match(/^\/product\/([^/]+)\/?$/);
  return { slug: match?.[1] ?? null, isHome: path === '/' };
}
