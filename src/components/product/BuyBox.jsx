import React, { useState } from 'react';
import { LuShoppingBag as ShoppingBag, LuMessageCircle as MessageCircle, LuShieldCheck as ShieldCheck, LuTruck as Truck, LuRotateCcw as RotateCcw, LuVideo as Video, LuShare2 as Share2, LuPlus as Plus, LuMinus as Minus } from 'react-icons/lu';
import { useShop } from '../../context/ShopContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { MAX_QTY, couponList } from '../../../shared/pricing.js';
import { navigate } from '../../hooks/useRoute.js';
import { pincodeInfo } from '../../data/pincodes.js';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';
import { useContent } from '../../context/ContentContext.jsx';
import { fill } from '../../utils/fill.js';

export default function BuyBox({ product, color, size }) {
  const { addItem, lines, pincode, rules } = useShop();
  const { openModal } = useUI();
  const { product: txt } = useContent().content;
  const [qty, setQty] = useState(1);
  const [copied, setCopied] = useState(false);
  const delivery = pincodeInfo(pincode);
  const share = () =>
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });

  return (
    <div className="lg:col-span-3">
      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 flex flex-col gap-3.5 sticky top-28">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            {txt.inStock}
          </span>
          <button
            onClick={share}
        className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1"
            title="Copy Product Link"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copied ? txt.copiedLabel : txt.shareLabel}</span>
          </button>
        </div>

        {/* Delivery ETA */}
        <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-slate-900">
            <Truck className="w-4 h-4 text-blue-600" />
            <span>{product.price >= rules.freeDeliveryMin ? txt.freeDelivery : txt.deliveryLabel} {delivery.eta}</span>
          </div>
          <div className="text-slate-500 mt-0.5 pl-5">
            {txt.deliveringTo} <span className="font-semibold text-slate-700">{delivery.city}</span> •{' '}
            <button onClick={() => openModal('pincode')} className="text-blue-600 underline">
              {txt.changeLabel}
            </button>
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
          <span>{txt.quantityLabel}</span>
          <div className="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="px-2.5 py-1.5 hover:bg-slate-100"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-3 py-1.5 font-extrabold text-slate-900">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
              className="px-2.5 py-1.5 hover:bg-slate-100"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => { addItem(product, qty, color, size); openModal('bag'); }} className="py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition">
            <ShoppingBag className="w-4 h-4 text-emerald-400" /><span>{txt.addToCartLabel}</span>
          </button>
          <button onClick={() => { if (!lines.some((l) => l.id === product.id && l.color === color && l.size === size)) addItem(product, qty, color, size); navigate('/checkout'); }} className="py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm transition">{txt.buyNowLabel}</button>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-2.5 text-[11px] space-y-1">
          <div className="font-extrabold text-slate-900">{txt.offersTitle}</div>
          {couponList(rules).slice(0, 3).map((c) => <div key={c.code} className="text-slate-600"><b className="text-emerald-700">{c.code}</b>: {c.desc}</div>)}
          <button onClick={() => navigate('/offers')} className="text-blue-600 font-bold">{txt.viewCouponsLabel}</button>
        </div>

        {/* Live Video Fabric Check Button */}
        <a
          href={buildWhatsAppUrl(fill(txt.videoCheckMessage, { title: product.title, sku: product.sku, color }))}
          target="_blank"
          rel="noreferrer"
          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 font-bold text-xs flex items-center justify-center gap-1.5 transition"
        >
          <Video className="w-4 h-4" />
          <span>{txt.videoCheckLabel}</span>
        </a>

        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${fill(txt.whatsappShareMessage, { title: product.title })}\n${window.location.href}`)}`}
          target="_blank"
          rel="noreferrer"
          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{txt.whatsappShareLabel}</span>
        </a>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-[11px] text-slate-600">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{txt.trustPayment}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <RotateCcw className="w-4 h-4 text-blue-600 shrink-0" />
            <span>{txt.trustExchange}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
