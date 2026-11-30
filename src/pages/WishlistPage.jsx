import React from 'react';
import ProductCard from '../components/catalog/ProductCard.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { navigate } from '../hooks/useRoute.js';

export default function WishlistPage() {
  const { products, wishlist } = useShop();
  const items = products.filter((p) => wishlist.includes(p.id));
  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
      <h1 className="text-xl font-extrabold mb-5">My Wishlist ({items.length})</h1>
      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 py-16 text-center space-y-3">
          <p className="text-sm text-slate-500">Tap the heart on any product to save it here.</p>
          <button onClick={() => navigate('/shop')} className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">Browse products</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </main>
  );
}
