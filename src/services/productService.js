// Data-access layer. Components never import data/products.js directly,
// so moving to a backend means editing this file only.
import { PRODUCTS } from '../data/products.js';

const API = import.meta.env.VITE_API_URL;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function fetchProducts() {
  if (API) {
    const res = await fetch(`${API}/products`);
    if (!res.ok) throw new Error('Could not load products');
    return res.json();
  }
  await wait(120);
  return PRODUCTS;
}

export async function fetchProductBySlug(slug) {
  if (API) {
    const res = await fetch(`${API}/products/${encodeURIComponent(slug)}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error('Could not load product');
    return res.json();
  }
  await wait(80);
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}
