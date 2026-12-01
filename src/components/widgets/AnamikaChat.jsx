import React, { useEffect, useRef, useState } from 'react';
import { LuX as X, LuSend as Send, LuSparkles as Sparkles, LuArrowRight as Arrow } from 'react-icons/lu';
import TextileArt from '../common/TextileArt.jsx';
import { anamikaReply } from '../../data/anamika.js';
import { useShop } from '../../context/ShopContext.jsx';
import { useContent } from '../../context/ContentContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { navigate, productPath } from '../../hooks/useRoute.js';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';
import { formatINR } from '../../utils/format.js';
import { api } from '../../services/api.js';

// null = not tried yet, false = the AI service is not set up (use the built-in answers), true = working.
let aiState = null;

export const welcomeMessage = (faq) => ({ sender: 'bot', text: faq.welcome });

export function Avatar({ className = 'w-8 h-8 text-sm' }) {
  return (
    <span className={`shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 text-white font-black flex items-center justify-center ring-2 ring-white/70 ${className}`} aria-hidden="true">
      A
    </span>
  );
}

export default function AnamikaChat({ open, onClose, messages, setMessages }) {
  const { pincode, products, rules } = useShop();
  const { faq } = useContent().content;
  const { openModal } = useUI();
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const turn = useRef(0);
  const end = useRef(null);
  const field = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' });
  }, [messages, typing, open]);
  useEffect(() => {
    if (open) field.current?.focus({ preventScroll: true });
  }, [open]);

  const ask = async (question) => {
    const q = question.trim();
    if (!q || typing) return;
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: q }]);
    setTyping(true);
    turn.current += 1;

    const local = anamikaReply(q, { products, faq, rules, pincode, turn: turn.current });
    let answer = local;
    const started = Date.now();
    if (local.fallback && aiState !== false) {
      try {
        const history = [...messages, { sender: 'user', text: q }]
          .filter((m) => m.text)
          .slice(-10)
          .map((m) => ({ role: m.sender === 'bot' ? 'assistant' : 'user', content: m.text }));
        const { reply } = await api.chat({ messages: history, pincode });
        aiState = true;
        const cards = [...reply.matchAll(/\/product\/([a-z0-9-]+)/g)]
          .map((m) => products.find((p) => p.slug === m[1]))
          .filter(Boolean)
          .slice(0, 3);
        answer = { text: reply.replace(/\s*\/product\/[a-z0-9-]+/g, '').trim() || local.text, products: cards, chips: local.chips };
      } catch (err) {
        // 503 means the service is not set up; other errors may pass, so only stop asking on 503/404.
        if (err.status === 503 || err.status === 404) aiState = false;
      }
    }
    // a short pause so the answer feels like a conversation
    const wait = Math.max(0, 550 - (Date.now() - started));
    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: 'bot', ...answer }]);
      setTyping(false);
    }, wait);
  };

  const runAction = (action) => {
    if (action.type === 'navigate') {
      navigate(action.path);
      onClose();
    } else if (action.type === 'modal') {
      openModal(action.name);
    } else if (action.type === 'whatsapp') {
      window.open(buildWhatsAppUrl(action.message), '_blank', 'noopener');
    }
  };
  const lastBot = [...messages].reverse().find((m) => m.sender === 'bot');
  const chips = (lastBot?.chips?.length ? lastBot.chips : faq.chips).slice(0, 5);

  return (
    <section
      aria-label={faq.title}
      className="w-[calc(100vw-1.5rem)] max-w-[24rem] h-[34rem] max-h-[calc(100dvh-8.5rem)] sm:max-h-[calc(100dvh-10.5rem)] bg-white rounded-3xl shadow-2xl shadow-fuchsia-900/30 border border-fuchsia-100 overflow-hidden flex flex-col"
    >
      <div className="shrink-0 bg-gradient-to-r from-blue-700 to-blue-900 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <Avatar className="w-9 h-9 text-base" />
          <div className="min-w-0">
            <div className="text-sm font-extrabold leading-tight">{faq.title}</div>
            <div className="text-[11px] text-white/85 flex items-center gap-1.5 truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-300 animate-pulse shrink-0" />
              <span className="truncate">{faq.subtitle}</span>
            </div>
          </div>
        </div>
        <button onClick={onClose} aria-label="Close chat" className="btn-flat p-1.5 rounded-full text-white/90 hover:bg-white/20">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-3 py-3 flex-1 min-h-0 overflow-y-auto space-y-3 bg-gradient-to-b from-fuchsia-50/70 to-white text-[13px]" aria-live="polite">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : ''}`}>
            {m.sender === 'bot' && <Avatar className="w-6 h-6 text-[11px] mt-0.5" />}
            <div className={`max-w-[85%] space-y-2 ${m.sender === 'user' ? 'items-end' : ''}`}>
              <div
                className={`px-3 py-2 rounded-2xl leading-relaxed whitespace-pre-line break-words ${
                  m.sender === 'bot'
                    ? 'bg-white border border-fuchsia-100 text-slate-800 rounded-tl-md shadow-sm'
                    : 'bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-tr-md shadow-md'
                }`}
              >
                {m.text}
              </div>
              {m.products?.map((p) => (
                <button
                  key={p.id}
                  onClick={() => { navigate(productPath(p)); onClose(); }}
                  className="btn-flat w-full flex items-center gap-2.5 p-2 rounded-2xl bg-white border border-fuchsia-100 hover:border-fuchsia-300 hover:shadow-md text-left transition"
                >
                  <span className="w-12 h-14 rounded-xl overflow-hidden shrink-0 block">
                    <TextileArt pattern={p.pattern} palette={p.palette} image={p.image} alt={p.title} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold text-slate-900 line-clamp-2">{p.title}</span>
                    <span className="block text-xs mt-0.5">
                      <b className="text-fuchsia-700">{formatINR(p.price)}</b>{' '}
                      <s className="text-slate-400">{formatINR(p.mrp)}</s>
                    </span>
                  </span>
                  <Arrow className="w-4 h-4 text-fuchsia-500 shrink-0" />
                </button>
              ))}
              {m.actions?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {m.actions.map((a) => (
                    <button
                      key={a.label}
                      onClick={() => runAction(a)}
                      className="btn-soft px-3 py-1.5 rounded-full text-[11px] font-bold text-fuchsia-700 border border-fuchsia-200"
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-2 items-center" aria-label="Anamika is typing">
            <Avatar className="w-6 h-6 text-[11px]" />
            <div className="px-3 py-2.5 rounded-2xl rounded-tl-md bg-white border border-fuchsia-100 shadow-sm flex gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={end} />
      </div>

      <div className="shrink-0 px-3 py-2 bg-white border-t border-fuchsia-100 flex gap-1.5 overflow-x-auto no-scrollbar">
        {chips.map((chip) => (
          <button
            key={chip}
            onClick={() => ask(chip)}
            className="btn-flat px-2.5 py-1 rounded-full bg-fuchsia-50 hover:bg-fuchsia-100 text-fuchsia-800 border border-fuchsia-100 text-[11px] font-semibold whitespace-nowrap transition"
          >
            {chip}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="shrink-0 p-2.5 bg-white border-t border-fuchsia-100 flex items-center gap-2"
      >
        <input
          ref={field}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={faq.inputPlaceholder}
          aria-label={faq.inputPlaceholder}
          maxLength={300}
          className="flex-1 min-w-0 text-[13px] px-3.5 py-2.5 rounded-full bg-fuchsia-50 focus:bg-white border border-fuchsia-100 focus:border-fuchsia-400 focus:outline-none"
        />
        <button type="submit" disabled={!input.trim() || typing} aria-label="Send" className="p-2.5 rounded-full bg-fuchsia-600 text-white">
          <Send className="w-4 h-4" />
        </button>
      </form>
      <div className="shrink-0 pb-2 text-center text-[10px] text-slate-400 flex items-center justify-center gap-1">
        <Sparkles className="w-3 h-3" /> Anamika is an automated assistant
      </div>
    </section>
  );
}
