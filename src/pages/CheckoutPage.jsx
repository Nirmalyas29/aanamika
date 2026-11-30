import React, { useState } from 'react';
import { LuCircleCheck as Check } from 'react-icons/lu';
import AddressForm from '../components/cart/AddressForm.jsx';
import ReceiptStep from '../components/cart/ReceiptStep.jsx';
import PriceDetails from '../components/cart/PriceDetails.jsx';
import CouponBox from '../components/cart/CouponBox.jsx';
import TextileArt from '../components/common/TextileArt.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { navigate } from '../hooks/useRoute.js';
import { placeOrder } from '../services/orders.js';
import { pincodeInfo } from '../data/pincodes.js';
import { formatINR } from '../utils/format.js';

const PAYMENT = [
  ['Cash on Delivery (COD) + WhatsApp Confirmation', 'Pay in cash when your order arrives. We confirm on WhatsApp first.'],
  ['Pay via WhatsApp (UPI / bank transfer)', 'Send your order on WhatsApp and we share a UPI link or QR to pay.'],
  ['Live Video Call Fabric Check Before Dispatch', 'We show you the exact piece on a video call, then you pay by COD or UPI.']
];

export default function CheckoutPage() {
  const { lines, totals, appliedCoupon, clearBag, addOrder, pincode } = useShop();
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: pincodeInfo(pincode).city || '', pincode, preference: PAYMENT[0][0], notes: '' });
  const [step, setStep] = useState(1);
  const [placed, setPlaced] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (placed) return <main className="flex-1 max-w-xl w-full mx-auto px-4 py-8"><div className="bg-white rounded-2xl border border-slate-200"><ReceiptStep order={placed} /></div></main>;
  if (lines.length === 0) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center gap-3 py-24 text-center">
        <p className="text-sm font-bold">Your cart is empty.</p>
        <button onClick={() => navigate('/shop')} className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">Continue shopping</button>
      </main>
    );
  }

  const place = async () => {
    setBusy(true);
    setError('');
    try {
      const order = await placeOrder({ lines, totals, coupon: appliedCoupon, customer: form });
      addOrder(order);
      clearBag();
      setPlaced(order);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };
  const head = (n, title, done) => (
    <div className={`flex items-center gap-3 px-4 py-3 text-sm font-extrabold ${step === n ? 'bg-blue-600 text-white' : 'bg-white text-slate-700'}`}>
      <span className={`w-6 h-6 rounded text-xs flex items-center justify-center ${step === n ? 'bg-white text-blue-600' : 'bg-slate-100'}`}>{done ? <Check className="w-4 h-4 text-emerald-600" /> : n}</span>
      {title}
      {done && step !== n && <button onClick={() => setStep(n)} className="ml-auto text-xs text-blue-600 font-bold">CHANGE</button>}
    </div>
  );

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-8 space-y-3">
        <section className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
          {head(1, 'Delivery Address', step > 1)}
          {step === 1 && <div className="p-4"><AddressForm form={form} setForm={setForm} onNext={() => setStep(2)} /></div>}
          {step > 1 && <div className="px-4 py-3 text-xs text-slate-600"><b className="text-slate-900">{form.name}</b> • {form.phone}<br />{form.address}, {form.city} - {form.pincode}</div>}
        </section>

        <section className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
          {head(2, 'Order Summary', step > 2)}
          {step === 2 && (
            <div className="p-4 space-y-3">
              {lines.map((l) => (
                <div key={`${l.id}-${l.color}-${l.size}`} className="flex gap-3 text-xs">
                  <div className="w-14 h-16 rounded-lg overflow-hidden shrink-0"><TextileArt pattern={l.pattern} palette={l.palette} image={l.image} alt={l.title} /></div>
                  <div className="flex-1 min-w-0"><div className="font-bold line-clamp-2">{l.title}</div><div className="text-slate-500">{l.color} • {l.size} • Qty {l.qty}</div></div>
                  <div className="font-extrabold">{formatINR(l.price * l.qty)}</div>
                </div>
              ))}
              <div className="flex gap-2 pt-2">
                <button onClick={() => navigate('/cart')} className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold">Edit cart</button>
                <button onClick={() => setStep(3)} className="px-8 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-extrabold">Continue</button>
              </div>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
          {head(3, 'Payment & WhatsApp Confirmation', false)}
          {step === 3 && (
            <div className="p-4 space-y-3">
              {PAYMENT.map(([value, hint]) => (
                <label key={value} className={`flex gap-3 p-3 rounded-xl border cursor-pointer ${form.preference === value ? 'border-blue-600 bg-blue-50' : 'border-slate-200'}`}>
                  <input type="radio" name="pay" checked={form.preference === value} onChange={() => setForm({ ...form, preference: value })} className="mt-1" />
                  <span><span className="block text-sm font-bold">{value}</span><span className="block text-xs text-slate-500">{hint}</span></span>
                </label>
              ))}
              {error && <div role="alert" className="text-xs font-bold text-rose-600">{error}</div>}
              <button onClick={place} disabled={busy} className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2">
                <WhatsAppIcon monochrome className="w-5 h-5" /> {busy ? 'Placing order…' : `Place Order • ${formatINR(totals.total)}`}
              </button>
            </div>
          )}
        </section>
      </div>
      <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-32"><PriceDetails /><CouponBox /></aside>
    </main>
  );
}
