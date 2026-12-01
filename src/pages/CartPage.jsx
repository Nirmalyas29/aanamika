import React from 'react';
import { LuShoppingCart as Cart, LuTruck as Truck, LuHeart as Heart } from 'react-icons/lu';
import TextileArt from '../components/common/TextileArt.jsx';
import CouponBox from '../components/cart/CouponBox.jsx';
import PriceDetails from '../components/cart/PriceDetails.jsx';
import ProductRow from '../components/catalog/ProductRow.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { useUI } from '../context/UIContext.jsx';
import { navigate, productPath } from '../hooks/useRoute.js';
import { pincodeInfo } from '../data/pincodes.js';
import { formatINR, discountPercent } from '../utils/format.js';
import { useContent } from '../context/ContentContext.jsx';
import { fill } from '../utils/fill.js';

export default function CartPage() {
  const { lines, products, totals, changeQty, removeItem, saveForLater, pincode, wishlist, addItem, toggleWishlist, rules } = useShop();
  const { openModal } = useUI();
  const { cart: txt } = useContent().content;
  const delivery = pincodeInfo(pincode);
  const saved = products.filter((p) => wishlist.includes(p.id));
  const picks = products.filter((p) => p.isBestSeller && !lines.some((l) => l.id === p.id));

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
      {lines.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 py-16 text-center space-y-3">
          <Cart className="w-12 h-12 text-slate-300 mx-auto" />
          <h1 className="text-lg font-extrabold">{txt.emptyTitle}</h1>
          <p className="text-sm text-slate-500">{txt.emptyText}</p>
          <button onClick={() => navigate('/shop')} className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold">{txt.shopNowLabel}</button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <section className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-2 text-sm">
              <div className="flex items-center gap-2 font-bold"><Truck className="w-4 h-4 text-blue-600" /> {fill(txt.deliverTo, { city: delivery.city, pincode })}</div>
              <button onClick={() => openModal('pincode')} className="px-3 py-1 rounded-lg border border-blue-200 text-blue-600 text-xs font-bold">{txt.changeLabel}</button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
              <h1 className="px-4 py-3 text-base font-extrabold">{fill(txt.title, { count: totals.units })}</h1>
              {lines.map((item) => (
                <div key={`${item.id}-${item.color}-${item.size}`} className="p-4">
                  <div className="flex gap-4">
                    <div onClick={() => navigate(productPath(item))} className="w-24 h-28 rounded-lg overflow-hidden shrink-0 cursor-pointer"><TextileArt pattern={item.pattern} palette={item.palette} image={item.image} alt={item.title} /></div>
                    <div className="flex-1 min-w-0">
                      <h2 onClick={() => navigate(productPath(item))} className="text-sm font-bold text-slate-900 hover:text-blue-600 cursor-pointer line-clamp-2">{item.title}</h2>
                      <div className="text-xs text-slate-500 mt-1">{item.color} • {item.size}</div>
                      <div className="text-xs text-slate-500">{txt.sellerLine}</div>
                      <div className="flex flex-wrap items-baseline gap-2 mt-2">
                        <span className="text-xs text-slate-400 line-through">{formatINR(item.mrp * item.qty)}</span>
                        <span className="text-base font-extrabold">{formatINR(item.price * item.qty)}</span>
                        <span className="text-xs font-bold text-emerald-700">{discountPercent(item)}% off</span>
                      </div>
                    </div>
                    <div className="hidden sm:block text-xs text-slate-600 text-right shrink-0">{fill(txt.itemDelivery, { eta: delivery.eta })}<div className="text-emerald-700 font-semibold">{fill(txt.itemFreeOver, { amount: formatINR(rules.freeDeliveryMin) })}</div></div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 mt-3 text-xs font-bold">
                    <div className="flex items-center gap-2">
                      <button onClick={() => changeQty(item, -1)} aria-label="Decrease" className="w-7 h-7 rounded-full border border-slate-300 hover:bg-slate-100">-</button>
                      <span className="w-9 text-center border border-slate-300 rounded py-1">{item.qty}</span>
                      <button onClick={() => changeQty(item, 1)} aria-label="Increase" className="w-7 h-7 rounded-full border border-slate-300 hover:bg-slate-100">+</button>
                    </div>
                    <button onClick={() => saveForLater(item)} className="uppercase hover:text-blue-600">{txt.saveForLater}</button>
                    <button onClick={() => removeItem(item)} className="uppercase hover:text-rose-600">{txt.removeLabel}</button>
                  </div>
                </div>
              ))}
              <div className="p-4 flex justify-end sticky bottom-0 bg-white rounded-b-2xl">
                <button onClick={() => navigate('/checkout')} className="w-full sm:w-auto px-12 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm">{txt.placeOrderLabel}</button>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-32">
            <CouponBox />
            <PriceDetails />
            <button onClick={() => navigate('/checkout')} className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm lg:hidden">{txt.placeOrderLabel}</button>
          </aside>
        </div>
      )}

      {saved.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-4">
          <h2 className="text-base font-extrabold mb-3 flex items-center gap-2"><Heart className="w-4 h-4 text-rose-500" /> {fill(txt.savedTitle, { count: saved.length })}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {saved.map((p) => (
              <div key={p.id} className="flex gap-3 p-3 border border-slate-200 rounded-xl">
                <div className="w-14 h-16 rounded-lg overflow-hidden shrink-0"><TextileArt pattern={p.pattern} palette={p.palette} image={p.image} alt={p.title} /></div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold line-clamp-2">{p.title}</div>
                  <div className="text-xs font-extrabold mt-1">{formatINR(p.price)}</div>
                  <div className="flex gap-3 mt-1 text-[11px] font-bold">
                    <button onClick={() => { addItem(p); toggleWishlist(p.id); }} className="text-blue-600 uppercase">{txt.moveToCart}</button>
                    <button onClick={() => toggleWishlist(p.id)} className="text-slate-500 uppercase">{txt.removeLabel}</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      <ProductRow title={txt.alsoLovedTitle} products={picks} to="/collection/best-sellers" />
    </main>
  );
}
