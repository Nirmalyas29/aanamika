import React from 'react';
import { LuCircleHelp as HelpCircle } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import FaqChat from './FaqChat.jsx';
import WhatsAppMenu from './WhatsAppMenu.jsx';

export default function FloatingWidgets() {
  const { widget, setWidget } = useUI();
  const { contact } = useContent().content;
  const close = () => setWidget(null);
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5">
      {widget === 'faq' && <FaqChat onClose={close} />}
      {widget === 'whatsapp' && <WhatsAppMenu onClose={close} />}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setWidget(widget === 'faq' ? null : 'faq')}
      className="px-3.5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-lg border border-slate-700 flex items-center gap-1.5 transition"
          >
            <HelpCircle className="w-4 h-4 text-blue-400" />
            <span>{contact.floatingFaqLabel}</span>
          </button>

          <button
            onClick={() => setWidget(widget === 'whatsapp' ? null : 'whatsapp')}
      className="px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 text-xs font-extrabold shadow-lg flex items-center gap-2 transition"
          >
            <WhatsAppIcon monochrome className="w-5 h-5" />
            <span>{contact.floatingChatLabel}</span>
          </button>
        </div>
    </div>
  );
}
