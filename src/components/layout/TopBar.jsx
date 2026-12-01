import React from 'react';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';

export default function TopBar() {
  const { openModal } = useUI();
  const { topbar } = useContent().content;

  return (
    <div className="bg-gradient-to-r from-fuchsia-700 via-pink-600 to-orange-500 text-white text-xs py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/40 text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-300 animate-pulse" />
            {topbar.badge}
          </span>
          <span className="text-white">
            {topbar.message}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => openModal('track')}
            className="text-white/90 hover:text-white transition font-semibold"
          >
            {topbar.trackLabel}
          </button>
          <a
            href={buildWhatsAppUrl(topbar.chatMessage)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-white hover:text-yellow-200 font-bold"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>{topbar.chatLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
