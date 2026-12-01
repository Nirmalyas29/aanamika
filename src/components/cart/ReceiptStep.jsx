import React, { useState } from 'react';
import { LuCopy as Copy, LuCircleCheck as CheckCircle2, LuTriangleAlert as Alert } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import OrderBreakdown from './OrderBreakdown.jsx';

export default function ReceiptStep({ order }) {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard?.writeText(order.summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  const { customer } = order;

  return (
    <div className="flex-1 overflow-y-auto p-4 pb-28 sm:p-5 sm:pb-5 space-y-4 text-xs">
      <div className={`p-4 rounded-2xl border text-center space-y-1.5 ${order.saved ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
        {order.saved ? <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto" /> : <Alert className="w-9 h-9 text-amber-600 mx-auto" />}
        <div className="text-sm font-extrabold text-slate-900">Order Reference: {order.orderId}</div>
        <p className="text-slate-600">
          {order.saved
            ? 'Your order is saved with Aanamika. Send it on WhatsApp now so we can confirm stock and share the payment link.'
            : 'We could not reach our order desk, so this order is not saved online yet. Please send it on WhatsApp to place it.'}
        </p>
      </div>

      <OrderBreakdown order={order} />

      <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 space-y-0.5 text-slate-600">
        <div className="font-bold text-slate-900">{customer.name} • {customer.phone}</div>
        <div>{customer.address}, {customer.city} - {customer.pincode}</div>
        <div>Payment: {customer.preference}</div>
        {customer.notes && <div>Notes: {customer.notes}</div>}
      </div>

      <a
        href={order.waUrl}
        target="_blank"
        rel="noreferrer"
        className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2"
      >
        <WhatsAppIcon monochrome className="w-5 h-5" />
        <span>Send Order on WhatsApp Now</span>
      </a>

      <button onClick={copy} className="btn-soft w-full py-2.5 rounded-xl border border-slate-300 font-bold flex items-center justify-center gap-1.5">
        <Copy className="w-4 h-4" />
        <span>{copied ? 'Copied Order Summary!' : 'Copy Order Summary'}</span>
      </button>
    </div>
  );
}
