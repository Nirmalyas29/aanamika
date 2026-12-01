import React from 'react';
import { useShop } from '../../context/ShopContext.jsx';
import { formatINR } from '../../utils/format.js';
import { findCoupon } from '../../../shared/pricing.js';
import FreeDeliveryBar from './FreeDeliveryBar.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import { fill } from '../../utils/fill.js';

export default function PriceDetails() {
  const { totals, appliedCoupon, rules } = useShop();
  const t = useContent().content.cart;
  const productDiscount = totals.mrpTotal - totals.subtotal;
  const row = 'flex justify-between';
  const coupon = appliedCoupon ? findCoupon(rules, appliedCoupon) : null;
  const couponShort = coupon && totals.units > 0 && totals.subtotal < coupon.min ? coupon.min - totals.subtotal : 0;
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 text-sm">
      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 pb-3 border-b border-slate-200">{t.priceTitle}</div>
      <div className="py-3 space-y-2.5 border-b border-dashed border-slate-300">
        <div className={row}><span>{fill(totals.units === 1 ? t.priceOne : t.priceMany, { count: totals.units })}</span><span>{formatINR(totals.mrpTotal)}</span></div>
        <div className={row}><span>{t.discountLabel}</span><span className="text-emerald-700 font-semibold">-{formatINR(productDiscount)}</span></div>
        {totals.bulkDiscount > 0 && <div className={row}><span>{fill(t.bulkSavings, { percent: Math.round(totals.bulkRate * 100) })}</span><span className="text-emerald-700 font-semibold">-{formatINR(totals.bulkDiscount)}</span></div>}
        {totals.couponDiscount > 0 && <div className={row}><span>{fill(t.couponLine, { code: appliedCoupon })}</span><span className="text-emerald-700 font-semibold">-{formatINR(totals.couponDiscount)}</span></div>}
        {couponShort > 0 && <div className="text-[11px] font-semibold text-amber-700">{fill(t.couponPending, { code: appliedCoupon, amount: formatINR(couponShort) })}</div>}
        <div className={row}><span>{t.deliveryCharges}</span>{totals.shipping ? <span>{formatINR(totals.shipping)}</span> : <span className="text-emerald-700 font-semibold">{t.freeWord}</span>}</div>
      </div>
      <div className="py-3 flex justify-between font-extrabold text-base border-b border-dashed border-slate-300"><span>{t.totalAmount}</span><span>{formatINR(totals.total)}</span></div>
      <div className="pt-3 text-xs font-bold text-emerald-700">{fill(t.youSave, { amount: formatINR(totals.savings) })}</div>
      <div className="mt-3"><FreeDeliveryBar /></div>
    </div>
  );
}
