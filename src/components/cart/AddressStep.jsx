import React, { useState } from 'react';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { placeOrder } from '../../services/orders.js';
import { useShop } from '../../context/ShopContext.jsx';

export default function AddressStep({ onBack, onDone }) {
  const { lines, totals, appliedCoupon, clearBag, addOrder, pincode } = useShop();
  const [form, setForm] = useState({
    name: '', phone: '', address: '', city: '', pincode,
    preference: 'Cash on Delivery (COD) + WhatsApp Confirmation', notes: ''
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const order = await placeOrder({ lines, totals, coupon: appliedCoupon, customer: form });
      addOrder(order);
      clearBag();
      onDone(order);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
        <form onSubmit={submit} className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-medium">
            No online payment required now. Your itemized order will open in WhatsApp for instant confirmation.
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Nirmalya Sengupta"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">WhatsApp Mobile Number *</label>
            <input
              type="tel"
              pattern="[+0-9 \-]{10,17}"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98300 XXXXX"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Complete Delivery Address *</label>
            <textarea
              required
              rows={2}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="House/Flat No., Street, Landmark"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700 block mb-1">City *</label>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Pincode *</label>
              <input
                type="text"
                required
                pattern="[0-9]{6}"
                maxLength={6}
                value={form.pincode}
                onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Confirmation Mode</label>
            <select
              value={form.preference}
              onChange={(e) => setForm({ ...form, preference: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
            >
              <option>Cash on Delivery (COD) + WhatsApp Confirmation</option>
              <option>Live Video Call Fabric Check Before Dispatch</option>
              <option>Confirm via WhatsApp Chat First</option>
            </select>
          </div>

          {error && <div role="alert" className="text-rose-600 font-bold">{error}</div>}

    <div className="flex gap-2 pt-3">
            <button
              type="button"
              onClick={onBack}
              className="px-4 py-2.5 rounded-xl border border-slate-300 font-bold"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={busy}
              className="flex-1 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 font-extrabold flex items-center justify-center gap-2"
            >
              <WhatsAppIcon monochrome className="w-4 h-4" />
              <span>{busy ? 'Preparing…' : 'Generate WhatsApp Order'}</span>
            </button>
          </div>
        </form>
  );
}
