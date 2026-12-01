import React, { useState } from 'react';
import { LuX as X, LuMessageCircleHeart as ChatIcon } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import AnamikaChat, { welcomeMessage } from './AnamikaChat.jsx';
import WhatsAppMenu from './WhatsAppMenu.jsx';

// Two round buttons: Anamika (chat) above, WhatsApp below. Labels show on hover and are read by screen readers.
const fab = 'group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white';
const tip = 'pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100 max-sm:hidden';

export default function FloatingWidgets() {
  const { widget, setWidget } = useUI();
  const { contact, faq } = useContent().content;
  const [messages, setMessages] = useState(() => [welcomeMessage(faq)]);
  const close = () => setWidget(null);
  const toggle = (name) => setWidget(widget === name ? null : name);

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-3">
      {/* kept mounted while hidden, so the conversation survives closing the window */}
      <div hidden={widget !== 'chat'}>
        <AnamikaChat open={widget === 'chat'} onClose={close} messages={messages} setMessages={setMessages} />
      </div>
      {widget === 'whatsapp' && <WhatsAppMenu onClose={close} />}

      <button
        onClick={() => toggle('chat')}
        aria-label={contact.floatingFaqLabel}
        aria-expanded={widget === 'chat'}
        className={`${fab} bg-fuchsia-600`}
      >
        {widget === 'chat' ? <X className="w-6 h-6" /> : <ChatIcon className="w-6 h-6 sm:w-7 sm:h-7" />}
        <span className={tip}>{contact.floatingFaqLabel}</span>
      </button>

      <button
        onClick={() => toggle('whatsapp')}
        aria-label={contact.floatingChatLabel}
        aria-expanded={widget === 'whatsapp'}
        className={`${fab} bg-[#25D366]`}
      >
        <WhatsAppIcon monochrome className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
        <span className={tip}>{contact.floatingChatLabel}</span>
      </button>
    </div>
  );
}
