import React, { useState } from 'react';
import { LuCopy as Copy } from 'react-icons/lu';
import { couponList } from '../../shared/pricing.js';
import { useContent } from '../context/ContentContext.jsx';
import { fill } from '../utils/fill.js';
import { useShop } from '../context/ShopContext.jsx';
import { navigate } from '../hooks/useRoute.js';
import { formatINR } from '../utils/format.js';

export default function OffersPage() {
  const { applyCoupon, totals, rules } = useShop();
  const { offers } = useContent().content;
  const [note, setNote] = useState('');
  const use = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    const r = applyCoupon(code);
    setNote(r.ok ? fill(offers.appliedNote, { code }) : fill(offers.copiedNote, { code, message: r.message }));
  };
  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-blue-700 text-white p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold">{offers.title}</h1>
        <p className="text-sm mt-2 text-white/90">{fill(offers.intro, { freeDelivery: formatINR(rules.freeDeliveryMin) })}</p>
      </div>
      {note && <div role="status" className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-bold text-emerald-800">{note}</div>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {couponList(rules).map((c) => (
          <div key={c.code} className="bg-white rounded-2xl border border-dashed border-slate-300 p-4 flex flex-col gap-2">
            <div className="text-2xl font-extrabold text-emerald-700">{c.title}</div>
            <p className="text-xs text-slate-600 flex-1">{c.desc}</p>
            <div className="flex items-center justify-between gap-2">
              <span className="px-2 py-1 rounded bg-blue-50 border border-blue-200 text-blue-700 text-xs font-extrabold">{c.code}</span>
              <button onClick={() => use(c.code)} className="inline-flex items-center gap-1 text-xs font-bold text-blue-600"><Copy className="w-3.5 h-3.5" /> {offers.copyApply}</button>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-5 text-sm">
        <h2 className="font-extrabold mb-2">{offers.multiTitle}</h2>
        <p className="text-slate-600">{offers.multiText}</p>
        <button onClick={() => navigate(totals.units ? '/cart' : '/shop')} className="mt-4 px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">{totals.units ? offers.goToCart : offers.startShopping}</button>
      </div>
    </main>
  );
}
