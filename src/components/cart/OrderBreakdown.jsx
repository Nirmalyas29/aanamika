import React from 'react';
import { formatINR } from '../../utils/format.js';

/** Items and the price breakdown of a saved order. Used by the receipt and by the admin Orders tab. */
export default function OrderBreakdown({ order, compact = false }) {
  const { items, totals, coupon } = order;
  const row = 'flex items-center justify-between gap-3';
  return (
    <div className={compact ? 'space-y-2 text-xs' : 'space-y-3 text-xs'}>
      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
        {items.map((i) => (
          <li key={`${i.id}-${i.color}-${i.size}`} className="flex items-start justify-between gap-3 px-3 py-2">
            <span className="min-w-0">
              <span className="block font-bold text-slate-900 break-words">{i.title}</span>
              <span className="block text-slate-500">
                {[i.sku, i.color, i.size].filter(Boolean).join(' • ')}
              </span>
              <span className="block text-slate-500">{i.qty} × {formatINR(i.price)}</span>
            </span>
            <span className="font-extrabold text-slate-900 shrink-0">{formatINR(i.price * i.qty)}</span>
          </li>
        ))}
      </ul>
      <dl className="space-y-1 px-1 text-slate-600">
        <div className={row}><dt>Subtotal</dt><dd>{formatINR(totals.subtotal)}</dd></div>
        {totals.bulkDiscount > 0 && <div className={`${row} text-emerald-700`}><dt>Multi-piece savings</dt><dd>-{formatINR(totals.bulkDiscount)}</dd></div>}
        {totals.couponDiscount > 0 && <div className={`${row} text-emerald-700`}><dt>Coupon {coupon}</dt><dd>-{formatINR(totals.couponDiscount)}</dd></div>}
        <div className={row}><dt>Delivery</dt><dd>{totals.shipping > 0 ? formatINR(totals.shipping) : 'FREE'}</dd></div>
        <div className={`${row} border-t border-slate-200 pt-1.5 text-sm font-extrabold text-slate-900`}><dt>Order total</dt><dd>{formatINR(totals.total)}</dd></div>
      </dl>
    </div>
  );
}
