import React from 'react';
import { LuTruck as Truck } from 'react-icons/lu';
import { useShop } from '../../context/ShopContext.jsx';
import { formatINR } from '../../utils/format.js';
import { useContent } from '../../context/ContentContext.jsx';
import { fill } from '../../utils/fill.js';

/** Progress towards free delivery, shown in the cart drawer and on the cart page. */
export default function FreeDeliveryBar() {
  const { totals, rules } = useShop();
  const t = useContent().content.cart;
  if (totals.units === 0 || !(rules.freeDeliveryMin > 0)) return null;
  const spent = totals.total - totals.shipping;
  const left = Math.max(0, rules.freeDeliveryMin - spent);
  const pct = Math.min(100, Math.round((spent / rules.freeDeliveryMin) * 100));
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3" role="status">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
        <Truck className={`w-4 h-4 shrink-0 ${left === 0 ? 'text-emerald-600' : 'text-blue-600'}`} />
        {left === 0 ? t.freeBarUnlocked : fill(t.freeBarLocked, { amount: formatINR(left) })}
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-slate-100 overflow-hidden" aria-hidden="true">
        <div className={`h-full rounded-full transition-all duration-300 ${left === 0 ? 'bg-emerald-500' : 'bg-blue-600'}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
