import React, { useState } from 'react';
import { LuX as X, LuCircleHelp as HelpCircle, LuSend as Send } from 'react-icons/lu';
import { faqReply } from '../../data/faq.js';
import { useShop } from '../../context/ShopContext.jsx';

export default function FaqChat({ onClose }) {
  const { pincode } = useShop();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Namaste! Welcome to Aanamika. Ask me anything about Cash on Delivery, Silk Mark purity, live video fabric checks, or wholesale pricing.'
    }
  ]);
  const ask = (question) => {
    const q = question.trim();
    if (!q) return;
    setMessages((prev) => [...prev, { sender: 'user', text: q }, { sender: 'bot', text: faqReply(q, pincode) }]);
    setInput('');
  };

  return (
    <div className="w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden mb-1">
      <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-blue-400" />
          <div>
            <div className="text-xs font-extrabold">Aanamika FAQ Assistant</div>
            <div className="text-[10px] text-slate-400">Instant answers • 24/7 Automated Help</div>
          </div>
        </div>
        <button onClick={() => onClose()} className="text-slate-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-3 h-64 overflow-y-auto space-y-2.5 bg-slate-50 text-xs">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`p-2.5 rounded-xl max-w-[88%] leading-relaxed ${
              m.sender === 'bot'
                ? 'bg-white border border-slate-200 text-slate-800'
                : 'bg-blue-600 text-white ml-auto'
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      {/* Quick FAQ Chips */}
      <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar">
        {['COD Available?', 'Live Video Call?', 'Silk Mark Pure?', 'Bulk Discount?'].map((chip) => (
          <button
            key={chip}
            onClick={() => ask(chip)}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-[11px] font-semibold whitespace-nowrap transition"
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
        className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          className="flex-1 text-xs px-3 py-2 rounded-xl bg-slate-100 focus:bg-white border border-slate-200 focus:outline-none"
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
