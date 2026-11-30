import React, { useState } from 'react';
import { LuCopy as Copy, LuCircleCheck as CheckCircle2 } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';

export default function ReceiptStep({ order }) {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard?.writeText(order.summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });

  return (
    <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-1.5">
        <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto" />
        <div className="text-sm font-extrabold text-slate-900">
          Order Reference: {order.orderId}
        </div>
        <p className="text-slate-600">
          Saved on this device. Tap below to send this receipt directly to Aanamika on WhatsApp!
        </p>
      </div>

      <pre className="p-3 rounded-xl bg-slate-900 text-slate-100 text-[11px] whitespace-pre-wrap font-mono leading-relaxed">
        {order.summaryText}
      </pre>

      <a
        href={order.waUrl}
        target="_blank"
        rel="noreferrer"
        className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-md"
      >
        <WhatsAppIcon monochrome className="w-5 h-5" />
        <span>Send Order on WhatsApp Now</span>
      </a>

      <button
        onClick={copy}
    className="btn-soft w-full py-2.5 rounded-xl border border-slate-300 font-bold flex items-center justify-center gap-1.5"
      >
        <Copy className="w-4 h-4" />
        <span>{copied ? 'Copied Order Summary!' : 'Copy Order Summary'}</span>
      </button>
    </div>
  );
}
