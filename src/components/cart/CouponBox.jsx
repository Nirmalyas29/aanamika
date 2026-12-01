import React, { useState } from 'react';
import { LuTicket as Ticket, LuCircleCheck as Check } from 'react-icons/lu';
import { couponList } from '../../../shared/pricing.js';
import { useShop } from '../../context/ShopContext.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import { formatINR } from '../../utils/format.js';
import { fill } from '../../utils/fill.js';

/** Flipkart-style offers panel: type a code or tap Apply on a listed coupon. */
export default function CouponBox() {
  const { totals, appliedCoupon, applyCoupon, removeCoupon } = useShop();
  const { rules, content } = useContent();
  const t = content.cart;
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const apply = (value) => {
    const r = applyCoupon(value);
    setResult(r);
    if (r.ok) setCode('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
      <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900"><Ticket className="w-4 h-4 text-blue-600" /> {t.couponBoxTitle}</div>
      <div className="flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && apply(code)}
          placeholder={t.couponPlaceholder}
          aria-label={t.couponPlaceholder}
          className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-slate-300 text-xs uppercase"
        />
        <button onClick={() => apply(code)} className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold">{t.couponApply}</button>
      </div>
      {result && <div className={`text-[11px] font-bold ${result.ok ? 'text-emerald-700' : 'text-rose-600'}`}>{result.message}</div>}

      <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {couponList(rules).map((c) => {
          const on = appliedCoupon === c.code;
          const eligible = totals.subtotal >= c.min;
          return (
            <li key={c.code} className={`rounded-xl border p-2.5 flex items-start justify-between gap-2 ${on ? 'border-emerald-500 bg-emerald-50' : 'border-dashed border-slate-300'}`}>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                  <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">{c.code}</span>
                  <span className="text-emerald-700">{c.title}</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1">{c.desc}</p>
                {!eligible && <p className="text-[11px] text-amber-700 font-semibold mt-0.5">{fill(t.couponUnlock, { amount: formatINR(c.min - totals.subtotal) })}</p>}
              </div>
              {on ? (
                <button onClick={() => { removeCoupon(); setResult(null); }} className="text-[11px] font-bold text-rose-600 shrink-0 flex items-center gap-1"><Check className="w-3.5 h-3.5" /> {t.couponRemove}</button>
              ) : (
                <button disabled={!eligible} onClick={() => apply(c.code)} className="text-[11px] font-extrabold text-blue-600 disabled:text-slate-400 shrink-0">{t.couponListApply}</button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
