import React from 'react';
import { LuHeart as Heart, LuScale as Scale, LuEye as Eye, LuStar as Star, LuShoppingCart as Cart } from 'react-icons/lu';
import TextileArt from '../common/TextileArt.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { navigate, productPath } from '../../hooks/useRoute.js';
import { formatINR, discountPercent, ratingOf, reviewCountOf, stockLeft } from '../../utils/format.js';
import { useContent } from '../../context/ContentContext.jsx';
import { fill } from '../../utils/fill.js';

export default function ProductCard({ product, viewMode }) {
  const { addItem, inCart, wishlist, toggleWishlist, compareIds, toggleCompare, rules } = useShop();
  const { cardText: t } = useContent().content;
  const discountPct = discountPercent(product);
  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const added = inCart(product.id);
  const left = stockLeft(product);
  const open = () => navigate(productPath(product));

  return (
    <article
      className={`bg-white rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition overflow-hidden flex ${
        viewMode === 'list' ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      <div onClick={open} className={`relative cursor-pointer overflow-hidden bg-slate-100 ${viewMode === 'list' ? 'sm:w-60 h-60 shrink-0' : 'h-64'}`}>
        <TextileArt pattern={product.pattern} palette={product.palette} image={product.image} alt={product.title} />

        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isBestSeller && <span className="px-2 py-0.5 rounded-md bg-slate-900/90 text-white text-[10px] font-bold">{t.bestSellerBadge}</span>}
          <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold">{fill(t.offBadge, { percent: discountPct })}</span>
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
            className="p-2 rounded-full bg-white/90 hover:bg-white shadow border border-slate-200"
            title={t.wishlistTitle}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}`} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); toggleCompare(product.id); }}
            className={`p-2 rounded-full shadow border ${isCompared ? 'bg-blue-600 text-white border-blue-600' : 'bg-white/90 text-slate-700 border-slate-200 hover:bg-white'}`}
            title={t.compareTitle}
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>

        <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between text-[10px] font-bold">
          <span className="px-2 py-0.5 rounded bg-white/95 text-slate-800 shadow-sm">{product.fabric}</span>
          <span className="px-2 py-0.5 rounded bg-slate-900/85 text-white flex items-center gap-1"><Eye className="w-3 h-3" /> {t.viewDetails}</span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="text-[11px] font-semibold text-blue-600 mb-1">{product.category}</div>
          <h3 onClick={open} className="font-bold text-sm text-slate-900 hover:text-blue-600 cursor-pointer line-clamp-2 leading-snug">{product.title}</h3>

          <div className="flex items-center gap-2 mt-2">
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[11px] font-bold">
              {ratingOf(product)} <Star className="w-3 h-3 fill-white" />
            </span>
            <span className="text-[11px] text-slate-500 font-medium">({reviewCountOf(product).toLocaleString('en-IN')})</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-2 mt-2">
            <span className="text-lg font-extrabold text-slate-900">{formatINR(product.price)}</span>
            <span className="text-xs text-slate-400 line-through">{formatINR(product.mrp)}</span>
            <span className="text-[11px] font-bold text-emerald-700">{fill(t.offText, { percent: discountPct })}</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {product.price >= rules.freeDeliveryMin ? <span className="font-semibold text-emerald-700">{t.freeDelivery}</span> : fill(t.extraDelivery, { fee: formatINR(rules.deliveryFee) })}
          </div>
          {left && <div className="text-[11px] font-bold text-rose-600 mt-1">{fill(t.onlyLeft, { left })}</div>}
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
          <button
            onClick={() => (added ? navigate('/cart') : addItem(product))}
            className={`py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              added ? 'border-emerald-600 text-emerald-700 bg-emerald-50' : 'btn-soft border-slate-300 hover:border-slate-900 text-slate-900'
            }`}
          >
            <Cart className="w-3.5 h-3.5" />
            <span>{added ? t.goToCart : t.addToCart}</span>
          </button>
          <button
            onClick={() => { if (!added) addItem(product); navigate('/checkout'); }}
            className="py-2 px-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition"
          >
            {t.buyNow}
          </button>
        </div>
      </div>
    </article>
  );
}
