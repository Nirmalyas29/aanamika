import React from 'react';
import { LuX as X, LuExternalLink as ExternalLink } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';

export default function WhatsAppMenu({ onClose }) {
  const { pincode } = useShop();

  return (
    <div className="w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden mb-1">
      <div className="bg-[#0F172A] text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <WhatsAppIcon className="w-5 h-5" />
          <div>
            <div className="text-xs font-extrabold">Aanamika WhatsApp Desk</div>
            <div className="text-[10px] text-emerald-400">Online • Replies in ~2 mins</div>
          </div>
        </div>
        <button onClick={() => onClose()} className="text-slate-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-3 space-y-1.5 text-xs">
        {[
          ['Check COD for my Pincode', `Namaste Aanamika! Please check Cash on Delivery availability for pincode ${pincode}.`],
          ['Request Live Fabric Video', 'Namaste Aanamika! I would like to see a live video of your best-selling silk sarees.'],
          ['Track My Order ID', 'Namaste Aanamika! Please share the dispatch status for my Order ID.'],
          ['Bulk / Boutique Enquiry', 'Namaste Aanamika! Please share wholesale & boutique reseller catalog pricing.']
        ].map(([label, msg]) => (
          <a
            key={label}
            href={buildWhatsAppUrl(msg)}
            target="_blank"
            rel="noreferrer"
            className="w-full px-3 py-2 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-800 hover:text-emerald-900 font-semibold flex items-center justify-between border border-slate-200 transition"
          >
            <span>{label}</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
          </a>
        ))}
      </div>
    </div>
  );
}
