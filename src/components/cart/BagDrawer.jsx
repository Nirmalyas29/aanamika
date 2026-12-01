import React from 'react';
import { LuShoppingCart as Cart, LuX as X } from 'react-icons/lu';
import TextileArt from '../common/TextileArt.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { navigate } from '../../hooks/useRoute.js';
import { formatINR } from '../../utils/format.js';
import FreeDeliveryBar from './FreeDeliveryBar.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import { fill } from '../../utils/fill.js';

/** Quick-look cart. The full cart and checkout live on their own pages. */
export default function BagDrawer() {
  const { lines, totals, changeQty, removeItem } = useShop();
  const { closeModal } = useUI();
  const { cart: txt } = useContent().content;
  const go = (path) => { closeModal(); navigate(path); };

  return (
    <div className="fixed inset-0 z-[60] bg-slate-950/60 flex justify-end" onClick={(e) => e.target === e.currentTarget && closeModal()}>
      <div role="dialog" aria-modal="true" aria-label="Cart" className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2"><Cart className="w-5 h-5 text-blue-600" /><h2 className="font-extrabold text-base">{fill(txt.title, { count: totals.units })}</h2></div>
          <button onClick={closeModal} aria-label="Close" className="p-1.5 rounded-lg hover:bg-slate-100"><X className="w-5 h-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {lines.length === 0 && (
            <div className="text-center py-16 space-y-3">
              <Cart className="w-10 h-10 text-slate-300 mx-auto" />
              <div className="text-sm font-bold text-slate-700">{txt.emptyTitle}</div>
              <button onClick={() => go('/shop')} className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">{txt.drawerEmptyLabel}</button>
            </div>
          )}
          {lines.map((item) => (
            <div key={`${item.id}-${item.color}-${item.size}`} className="p-3 rounded-xl border border-slate-200 flex gap-3">
              <div className="w-16 h-20 rounded-lg overflow-hidden shrink-0"><TextileArt pattern={item.pattern} palette={item.palette} image={item.image} alt={item.title} /></div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-slate-900 line-clamp-2">{item.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{item.color} • {item.size}</div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs font-extrabold">{formatINR(item.price * item.qty)}</span>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-slate-200 rounded-lg">
                      <button onClick={() => changeQty(item, -1)} aria-label="Decrease" className="px-2 py-1 text-xs hover:bg-slate-100">-</button>
                      <span className="px-2 text-xs font-bold">{item.qty}</span>
                      <button onClick={() => changeQty(item, 1)} aria-label="Increase" className="px-2 py-1 text-xs hover:bg-slate-100">+</button>
                    </div>
                    <button onClick={() => removeItem(item)} className="text-[11px] font-bold text-rose-600">{txt.removeLabel}</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {lines.length > 0 && (
          <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-3">
            <FreeDeliveryBar />
            <div className="flex justify-between text-sm font-extrabold"><span>{txt.drawerTotal}</span><span>{formatINR(totals.total)}</span></div>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => go('/cart')} className="btn-soft py-3 rounded-xl border border-slate-300 bg-white font-bold text-sm">{txt.viewCartLabel}</button>
              <button onClick={() => go('/checkout')} className="py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm">{txt.checkoutLabel}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
