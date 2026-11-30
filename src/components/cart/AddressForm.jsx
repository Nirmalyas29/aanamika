import React from 'react';

const field = 'w-full px-3 py-2 rounded-xl border border-slate-300 text-sm';
const label = 'font-bold text-slate-700 block mb-1 text-xs';

export default function AddressForm({ form, setForm, onNext }) {
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  return (
    <form onSubmit={(e) => { e.preventDefault(); onNext(); }} className="space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <div><label className={label}>Full Name *</label><input required value={form.name} onChange={set('name')} placeholder="e.g., Nirmalya Sengupta" className={field} /></div>
        <div><label className={label}>Mobile Number *</label><input required type="tel" pattern="[+0-9 \-]{10,17}" value={form.phone} onChange={set('phone')} placeholder="+91 98300 XXXXX" className={field} /></div>
      </div>
      <div><label className={label}>Address (House No., Street, Landmark) *</label><textarea required rows={2} value={form.address} onChange={set('address')} className={field} /></div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className={label}>City *</label><input required value={form.city} onChange={set('city')} className={field} /></div>
        <div><label className={label}>Pincode *</label><input required pattern="[0-9]{6}" maxLength={6} value={form.pincode} onChange={set('pincode')} className={field} /></div>
      </div>
      <div><label className={label}>Delivery notes (optional)</label><input value={form.notes} onChange={set('notes')} className={field} /></div>
      <button type="submit" className="w-full sm:w-auto px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm">Deliver to this address</button>
    </form>
  );
}
