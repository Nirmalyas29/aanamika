import React from 'react';
import { useShop } from '../../context/ShopContext.jsx';
import { formatINR } from '../../utils/format.js';
import { FREE_DELIVERY_MIN } from '../../../shared/pricing.js';

export default function PriceDetails() {
  const { totals, appliedCoupon } = useShop();
  const productDiscount = totals.mrpTotal - totals.subtotal;
  const row = 'flex justify-between';
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 text-sm">
      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 pb-3 border-b border-slate-200">Price Details</div>
      <div className="py-3 space-y-2.5 border-b border-dashed border-slate-300">
        <div className={row}><span>Price ({totals.units} item{totals.units === 1 ? '' : 's'})</span><span>{formatINR(totals.mrpTotal)}</span></div>
        <div className={row}><span>Discount</span><span className="text-emerald-700 font-semibold">-{formatINR(productDiscount)}</span></div>
        {totals.bulkDiscount > 0 && <div className={row}><span>Multi-piece savings ({Math.round(totals.bulkRate * 100)}%)</span><span className="text-emerald-700 font-semibold">-{formatINR(totals.bulkDiscount)}</span></div>}
        {totals.couponDiscount > 0 && <div className={row}><span>Coupon ({appliedCoupon})</span><span className="text-emerald-700 font-semibold">-{formatINR(totals.couponDiscount)}</span></div>}
        <div className={row}><span>Delivery Charges</span>{totals.shipping ? <span>{formatINR(totals.shipping)}</span> : <span className="text-emerald-700 font-semibold">FREE</span>}</div>
      </div>
      <div className="py-3 flex justify-between font-extrabold text-base border-b border-dashed border-slate-300"><span>Total Amount</span><span>{formatINR(totals.total)}</span></div>
      <div className="pt-3 text-xs font-bold text-emerald-700">You will save {formatINR(totals.savings)} on this order</div>
      {totals.shipping > 0 && <div className="mt-1 text-[11px] text-slate-500">Add {formatINR(FREE_DELIVERY_MIN - (totals.total - totals.shipping))} more for free delivery</div>}
    </div>
  );
}
