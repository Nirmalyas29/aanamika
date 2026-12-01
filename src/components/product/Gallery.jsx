import React, { useState } from 'react';
import { LuHeart as Heart, LuFlame as Flame, LuAward as Award } from 'react-icons/lu';
import TextileArt from '../common/TextileArt.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { useContent } from '../../context/ContentContext.jsx';

export default function Gallery({ product }) {
  const { wishlist, toggleWishlist } = useShop();
  const { product: txt, cardText } = useContent().content;
  const [angle, setAngle] = useState(0);

  return (
    <div className="lg:col-span-5 flex flex-col sm:flex-row-reverse gap-3">
      <div className="flex-1 relative rounded-2xl overflow-hidden border border-slate-200 aspect-[4/5] bg-slate-100">
        <TextileArt
          pattern={product.pattern}
          palette={product.palette}
          image={product.image}
          alt={product.title}
          angle={angle}
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isBestSeller && (
            <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 text-white text-[11px] font-bold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              {product.bestSellerRank || cardText.bestSellerBadge}
            </span>
          )}
          {product.silkMark && (
            <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              {txt.silkMarkBadge}
            </span>
          )}
        </div>
        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 p-2.5 rounded-full bg-white/90 hover:bg-white shadow border border-slate-200"
        >
          <Heart
            className={`w-5 h-5 ${
              wishlist.includes(product.id)
                ? 'fill-rose-500 text-rose-500'
                : 'text-slate-700'
            }`}
          />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="flex sm:flex-col gap-2 justify-center sm:justify-start">
        {txt.thumbnails.map((label, idx) => (
          <button
            key={label}
            onClick={() => setAngle(idx)}
            className={`w-16 h-20 rounded-xl overflow-hidden border-2 transition relative ${
              angle === idx ? 'border-blue-600 ring-2 ring-blue-100' : 'border-slate-200 opacity-75 hover:opacity-100'
            }`}
          >
            <TextileArt
              pattern={product.pattern}
              palette={product.palette}
              image={product.image}
              alt={product.title}
              angle={idx}
            />
            <span className="absolute bottom-0 inset-x-0 bg-slate-900/75 text-white text-[9px] font-semibold py-0.5 text-center">
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
