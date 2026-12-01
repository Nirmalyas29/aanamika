import React from 'react';
import { LuStar as Star, LuTag as Tag } from 'react-icons/lu';
import { useUI } from '../../context/UIContext.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import { formatINR, formatDate, discountPercent } from '../../utils/format.js';
import { fill } from '../../utils/fill.js';

export default function ProductInfo({ product, reviews, color, setColor, size, setSize }) {
  const { openModal } = useUI();
  const { rules, content } = useContent();
  const pt = content.product;
  const card = content.cardText;
  const tiers = [...rules.bulkTiers].sort((a, b) => a.units - b.units);

  return (
    <div className="lg:col-span-4 flex flex-col gap-4">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 mb-1">
          <span>{pt.skuLabel}: {product.sku}</span>
          <span>•</span>
          <span>{product.weave}</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
          {product.title}
        </h1>
        {reviews.length > 0 && (
        <div className="flex items-center gap-3 mt-2 text-xs">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-600 text-white font-bold">
            {(reviews.reduce((n, r) => n + r.rating, 0) / reviews.length).toFixed(1)} <Star className="w-3 h-3 fill-white" />
          </span>
          <span className="text-slate-600 font-medium">
            {fill(reviews.length === 1 ? pt.reviewCountOne : pt.reviewCountMany, { count: reviews.length })}
          </span>
        </div>
      )}
      </div>

      {/* Price Block */}
      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
        <div className="flex items-baseline gap-2.5">
          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {formatINR(product.price)}
          </span>
          <span className="text-sm text-slate-400 line-through">
            {formatINR(product.mrp)}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-xs font-extrabold">
            {fill(card.offBadge, { percent: Math.round(((product.mrp - product.price) / product.mrp) * 100) })}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 mt-1">
          {pt.priceNote}
        </p>
      </div>

      {/* Color Selector */}
      <div>
        <div className="text-xs font-bold text-slate-700 mb-2">
          {pt.shadeLabel} <span className="text-blue-600">{color}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                color === c
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Size Selector */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
          <span>
            {pt.sizeLabel} <span className="text-blue-600">{size}</span>
          </span>
          <button
            onClick={() => openModal('sizeGuide')}
            className="text-blue-600 hover:underline font-semibold"
          >
            {pt.sizeGuideLink}
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                size === s
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Meesho-Style Tiered Bulk / Boutique Reseller Offers */}
      <div className="p-3 rounded-xl border border-blue-200 bg-blue-50/50">
        <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5 mb-2">
          <Tag className="w-3.5 h-3.5 text-blue-600" />
          <span>{pt.bulkTitle}</span>
        </div>
        <div className="grid gap-2 text-center text-[11px]" style={{ gridTemplateColumns: `repeat(${tiers.length + 1}, minmax(0, 1fr))` }}>
          <div className="p-2 rounded-lg bg-white border border-slate-200">
            <div className="font-bold text-slate-900">{pt.oneUnit}</div>
            <div className="text-slate-600">{formatINR(product.price)}{pt.perPiece}</div>
          </div>
          {tiers.map((tier, i) => (
            <div key={tier.units} className={`p-2 rounded-lg bg-white border ${i === 0 ? 'border-blue-300' : 'border-emerald-300'}`}>
              <div className={`font-bold ${i === 0 ? 'text-blue-700' : 'text-emerald-700'}`}>{fill(pt.tierLabel, { units: tier.units, percent: tier.percent })}</div>
              <div className="text-slate-800 font-semibold">{formatINR(Math.round(product.price * (1 - tier.percent / 100)))}{pt.perPiece}</div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed">{product.description}</p>
    </div>
  );
}
