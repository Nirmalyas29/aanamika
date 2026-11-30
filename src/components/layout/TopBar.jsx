import React from 'react';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';

export default function TopBar() {
  const { openModal } = useUI();

  return (
    <div className="bg-[#0F172A] text-white text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            WhatsApp Direct Store
          </span>
          <span className="text-slate-200">
            No Payment Gateway Needed • 100% Cash on Delivery &amp; Live Video Fabric Check
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => openModal('track')}
            className="text-slate-300 hover:text-white transition font-medium"
          >
            Track Order ID
          </button>
          <a
            href={buildWhatsAppUrl('Namaste Aanamika! I would like assistance choosing a handloom piece.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-semibold"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
