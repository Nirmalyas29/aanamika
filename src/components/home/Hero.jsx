import React, { useState, useEffect } from 'react';
import { LuSparkles as Sparkles, LuFlame as Flame, LuArrowUpRight as ArrowUpRight } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import TextileArt from '../common/TextileArt.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { navigate, productPath } from '../../hooks/useRoute.js';
import { formatINR } from '../../utils/format.js';
import { productOrderUrl } from '../../utils/whatsapp.js';

export default function Hero() {
  const { products, pincode } = useShop();
  const flagged = products.filter((p) => p.isBestSeller).slice(0, 4);
  const bestSellers = flagged.length ? flagged : products.slice(0, 4);
  const [index, setHeroIdx] = useState(0);
  const heroIdx = index % bestSellers.length;
  const currentHeroProduct = bestSellers[heroIdx];

  useEffect(() => {
    const timer = setInterval(() => setHeroIdx((i) => i + 1), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-7 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Flagship Best-Seller Spotlight */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 text-xs font-bold">
              <Flame className="w-3.5 h-3.5" />
              {currentHeroProduct.bestSellerRank || 'Featured'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {currentHeroProduct.title}
          </h1>

          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            {currentHeroProduct.description}
          </p>

          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-extrabold text-white">
              {formatINR(currentHeroProduct.price)}
            </span>
            <span className="text-base text-slate-400 line-through">
              {formatINR(currentHeroProduct.mrp)}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
              Save {formatINR(currentHeroProduct.mrp - currentHeroProduct.price)} • Free COD
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={productOrderUrl(currentHeroProduct, pincode)}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 font-extrabold text-sm inline-flex items-center gap-2 shadow-lg transition"
            >
              <WhatsAppIcon monochrome className="w-5 h-5" />
              <span>Order on WhatsApp</span>
            </a>
            <button
              onClick={() => navigate(productPath(currentHeroProduct))}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm inline-flex items-center gap-1.5 transition"
            >
              <span>View Product Page</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Carousel Dots */}
          <div className="flex items-center gap-2 pt-2">
            {bestSellers.map((bs, idx) => (
              <button
                key={bs.id}
                onClick={() => setHeroIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  heroIdx === idx ? 'w-8 bg-blue-400' : 'w-2 bg-slate-600 hover:bg-slate-400'
                }`}
                aria-label={`Spotlight ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right: Current Best-Selling Products Interactive Grid inside Hero */}
        <div className="lg:col-span-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
                Current Best-Selling Weaves
              </h2>
            </div>
            <span className="text-[11px] text-emerald-300 font-semibold">Studio Picks</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {bestSellers.map((item, idx) => (
              <div
                key={item.id}
                onMouseEnter={() => setHeroIdx(idx)}
                className={`group rounded-xl p-2.5 border transition cursor-pointer flex flex-col justify-between ${
                  heroIdx === idx
                    ? 'bg-white text-slate-900 border-blue-400 shadow-lg'
                    : 'bg-slate-800/80 text-white border-slate-700 hover:border-slate-500'
                }`}
              >
                <div
                  onClick={() => navigate(productPath(item))}
                  className="relative h-24 rounded-lg overflow-hidden mb-2"
                >
                  <TextileArt pattern={item.pattern} palette={item.palette} image={item.image} alt={item.title} />
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-slate-950/80 text-white text-[10px] font-bold">
                    #{idx + 1} Best Seller
                  </span>
                </div>

                <div onClick={() => navigate(productPath(item))}>
                  <div className="text-xs font-bold line-clamp-1">{item.title}</div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs font-extrabold">{formatINR(item.price)}</span>
                  </div>
                </div>

                <a
                  href={productOrderUrl(item, pincode)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 w-full py-1.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 text-[11px] font-extrabold flex items-center justify-center gap-1 transition"
                >
                  <WhatsAppIcon monochrome className="w-3.5 h-3.5" />
                  <span>Quick Order</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
