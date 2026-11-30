import React from 'react';
import { LuShoppingBag as ShoppingBag, LuHeart as Heart, LuScale as Scale, LuEye as Eye } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import TextileArt from '../common/TextileArt.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { navigate, productPath } from '../../hooks/useRoute.js';
import { formatINR, formatDate, discountPercent } from '../../utils/format.js';
import { productOrderUrl } from '../../utils/whatsapp.js';

export default function ProductCard({ product, viewMode }) {
  const { addItem, pincode, wishlist, toggleWishlist, compareIds, toggleCompare } = useShop();
  const { openModal } = useUI();
  const discountPct = discountPercent(product);
  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  return (
    <article
          className={`bg-white rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition overflow-hidden flex ${
        viewMode === 'list' ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      {/* Product Visual */}
      <div
        onClick={() => navigate(productPath(product))}
        className={`relative cursor-pointer overflow-hidden bg-slate-100 ${
          viewMode === 'list' ? 'sm:w-60 h-60 shrink-0' : 'h-64'
        }`}
      >
        <TextileArt pattern={product.pattern} palette={product.palette} image={product.image} alt={product.title} />

        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isBestSeller && (
            <span className="px-2 py-0.5 rounded-md bg-slate-900/90 text-white text-[10px] font-bold">
              Best Seller
            </span>
          )}
          <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold">
            {discountPct}% OFF
          </span>
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className="p-2 rounded-full bg-white/90 hover:bg-white shadow border border-slate-200"
            title="Save to Wishlist"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
              }`}
            />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            className={`p-2 rounded-full shadow border ${
              isCompared
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white/90 text-slate-700 border-slate-200 hover:bg-white'
            }`}
            title="Compare Weave"
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>

        <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between text-[10px] font-bold">
          <span className="px-2 py-0.5 rounded bg-white/95 text-slate-800 shadow-sm">
            {product.fabric}
          </span>
          <span className="px-2 py-0.5 rounded bg-slate-900/85 text-white flex items-center gap-1">
            <Eye className="w-3 h-3" /> View Details
          </span>
        </div>
      </div>

      {/* Product Info & WhatsApp Actions */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
            <span className="font-semibold text-blue-600">{product.category}</span>
          </div>

          <h3
            onClick={() => navigate(productPath(product))}
            className="font-bold text-sm text-slate-900 hover:text-blue-600 cursor-pointer line-clamp-2 leading-snug"
          >
            {product.title}
          </h3>

          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-lg font-extrabold text-slate-900">
              {formatINR(product.price)}
            </span>
            <span className="text-xs text-slate-400 line-through">
              {formatINR(product.mrp)}
            </span>
            <span className="text-[11px] font-bold text-emerald-700">
              Free COD
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
          <button
            onClick={() => {
                addItem(product);
                openModal('bag');
              }}
            className="py-2 px-2.5 rounded-xl border border-slate-300 hover:border-slate-900 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5 transition"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Bag</span>
          </button>
          <a
            href={productOrderUrl(product, pincode)}
            target="_blank"
            rel="noreferrer"
            className="py-2 px-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition"
          >
            <WhatsAppIcon monochrome className="w-4 h-4" />
            <span>Order on WA</span>
          </a>
        </div>
      </div>
    </article>
  );
}
