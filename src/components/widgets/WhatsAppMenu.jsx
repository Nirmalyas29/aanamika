import React from 'react';
import { LuX as X, LuExternalLink as ExternalLink } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import { fill } from '../../utils/fill.js';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';

export default function WhatsAppMenu({ onClose }) {
  const { pincode } = useShop();
  const { contact } = useContent().content;

  return (
    <div className="w-[calc(100vw-1.5rem)] max-w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden mb-1">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <WhatsAppIcon className="w-5 h-5" />
          <div>
            <div className="text-xs font-extrabold">{contact.menuTitle}</div>
            <div className="text-[10px] text-emerald-50">{contact.menuStatus}</div>
          </div>
        </div>
        <button onClick={() => onClose()} className="text-white/80 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-3 space-y-1.5 text-xs">
        {contact.menuItems.map(({ label, message }) => (
          <a
            key={label}
            href={buildWhatsAppUrl(fill(message, { pincode }))}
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
