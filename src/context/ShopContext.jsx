import React, { createContext, useContext, useMemo, useState } from 'react';
import { usePersistentState } from '../hooks/usePersistentState.js';
import { useProducts } from '../hooks/useProducts.js';
import { priceBag, findCoupon, MAX_QTY } from '../../shared/pricing.js';
import { useContent } from './ContentContext.jsx';
import { formatINR } from '../utils/format.js';
import { fill } from '../utils/fill.js';

const ShopContext = createContext(null);
export const useShop = () => useContext(ShopContext);

export function ShopProvider({ children }) {
  const { products, loading } = useProducts();
  const { rules, content } = useContent();
  const [cart, setCart] = usePersistentState('aanamika:cart', []);
  const [wishlist, setWishlist] = usePersistentState('aanamika:wishlist', []);
  const [orders, setOrders] = usePersistentState('aanamika:orders', []);
  const [recent, setRecent] = usePersistentState('aanamika:recent', []);
  const [pincode, setPincode] = usePersistentState('aanamika:pincode', '700156');
  const [appliedCoupon, setAppliedCoupon] = usePersistentState('aanamika:coupon', null);
  const [compareIds, setCompareIds] = useState([]);

  // Cart lines always use the latest catalogue price.
  const lines = useMemo(
    () =>
      cart.flatMap((item) => {
        const p = products.find((x) => x.id === item.id);
        return p
          ? [{ ...item, slug: p.slug, sku: p.sku, title: p.title, price: p.price, mrp: p.mrp, pattern: p.pattern, palette: p.palette, image: p.image, category: p.category, colors: p.colors, sizes: p.sizes }]
          : [];
      }),
    [cart, products]
  );
  const totals = priceBag(lines, appliedCoupon, rules);
  const same = (a, b) => a.id === b.id && a.color === b.color && a.size === b.size;
  const inCart = (id) => cart.some((i) => i.id === id);

  const addItem = (product, qty = 1, color = product.colors?.[0], size = product.sizes?.[0]) => {
    const line = { id: product.id, color, size, qty };
    setCart((prev) =>
      prev.some((i) => same(i, line))
        ? prev.map((i) => (same(i, line) ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i))
        : [...prev, line]
    );
  };
  const changeQty = (line, delta) =>
    setCart((prev) => prev.map((i) => (same(i, line) ? { ...i, qty: Math.min(MAX_QTY, i.qty + delta) } : i)).filter((i) => i.qty > 0));
  const removeItem = (line) => setCart((prev) => prev.filter((i) => !same(i, line)));
  const saveForLater = (line) => {
    removeItem(line);
    setWishlist((prev) => (prev.includes(line.id) ? prev : [...prev, line.id]));
  };
  const clearBag = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  /** Returns { ok, message } so any screen can show the result. */
  const applyCoupon = (raw) => {
    const code = String(raw).trim().toUpperCase();
    const coupon = findCoupon(rules, code);
    if (!coupon) return { ok: false, message: content.cart.couponInvalid };
    if (totals.subtotal < coupon.min) {
      return { ok: false, message: fill(content.cart.couponMin, { amount: formatINR(coupon.min - totals.subtotal), code }) };
    }
    setAppliedCoupon(coupon.code);
    return { ok: true, message: fill(content.cart.couponApplied, { code }) };
  };

  const toggleWishlist = (id) => setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const toggleCompare = (id) => setCompareIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].slice(-3)));
  const pushRecent = (id) => setRecent((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 12));

  const value = {
    products, loading, lines, totals, addItem, changeQty, removeItem, saveForLater, clearBag, inCart,
    appliedCoupon, applyCoupon, removeCoupon: () => setAppliedCoupon(null),
    rules,
    wishlist, toggleWishlist, compareIds, setCompareIds, toggleCompare, recent, pushRecent,
    orders, addOrder: (o) => setOrders((prev) => [o, ...prev].slice(0, 20)),
    pincode, setPincode
  };
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
