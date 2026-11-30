import React, { useState } from 'react';
import { LuChevronRight as ChevronRight } from 'react-icons/lu';
import Gallery from '../components/product/Gallery.jsx';
import ProductInfo from '../components/product/ProductInfo.jsx';
import BuyBox from '../components/product/BuyBox.jsx';
import ProductTabs from '../components/product/ProductTabs.jsx';
import { useFilters } from '../context/FilterContext.jsx';
import { useReviews } from '../hooks/useReviews.js';

export default function ProductPage({ product }) {
  const { browse } = useFilters();
  const reviews = useReviews(product.id);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-5">
        <button onClick={() => browse()} className="hover:text-blue-600 font-medium">Home</button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button onClick={() => browse({ category: product.category })} className="hover:text-blue-600 font-medium">
          {product.category}
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 font-semibold truncate max-w-xs sm:max-w-md">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
        <Gallery product={product} />
        <ProductInfo product={product} reviews={reviews} color={color} setColor={setColor} size={size} setSize={setSize} />
        <BuyBox product={product} color={color} size={size} />
      </div>

      <ProductTabs product={product} reviews={reviews} />
    </main>
  );
}
