import React, { useState } from 'react';
import Modal from '../common/Modal.jsx';
import { useUI } from '../../context/UIContext.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { formatINR } from '../../utils/format.js';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';
import { useContent } from '../../context/ContentContext.jsx';
import { fill } from '../../utils/fill.js';

export default function TrackOrderModal() {
  const { closeModal } = useUI();
  const { orders } = useShop();
  const { popups: txt } = useContent().content;
  const [trackOrderId, setTrackOrderId] = useState('');

  return (
    <Modal title={txt.trackTitle} onClose={closeModal} className="max-w-md">
      <div className="flex gap-2">
        <input
          type="text"
          value={trackOrderId}
          onChange={(e) => setTrackOrderId(e.target.value)}
          placeholder={txt.trackPlaceholder}
          className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs"
        />
        <a
          href={buildWhatsAppUrl(fill(txt.trackMessage, { id: trackOrderId || 'ANM-2026' }))}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-xl bg-[#25D366] text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5"
        >
          <WhatsAppIcon monochrome className="w-4 h-4" />
          <span>{txt.trackButton}</span>
        </a>
      </div>
      {orders.length > 0 && (
        <div className="space-y-2 max-h-48 overflow-y-auto pt-2 border-t border-slate-100">
          <div className="text-[11px] font-bold text-slate-500">{txt.recentOrders}</div>
          {orders.map((o) => (
            <div
              key={o.orderId}
              className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
            >
              <div>
                <div className="font-bold text-slate-900">{o.orderId}</div>
                <div className="text-[11px] text-slate-500">
                  {o.date} • {formatINR(o.total)}
                </div>
              </div>
              <a
                href={o.waUrl}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-[11px]"
              >
                {txt.openInWhatsApp}
              </a>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
