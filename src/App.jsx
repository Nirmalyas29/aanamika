import React from 'react';

const WHATSAPP_NUMBER = import.meta.env?.VITE_WHATSAPP_NUMBER || '919830000000';
const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// NOTE: Best-effort scaffold. Your full pasted <App> was truncated; drop your complete
// component in here. This placeholder keeps the Vite + Vercel build working.
export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#0F172A]">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <img src="/logo.webp" alt="Aanamika" className="h-11 w-11 rounded-xl object-cover border border-slate-200" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          <div className="leading-tight">
            <div className="text-lg font-extrabold tracking-tight">Aanamika</div>
            <div className="text-[11px] text-slate-500">Silk Mark &amp; Artisan Handloom Store</div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-10">
        <h1 className="text-2xl sm:text-3xl font-extrabold">Authentic Handloom &amp; Boutique Marketplace</h1>
        <p className="mt-2 text-slate-600">Order on WhatsApp. Cash on Delivery. Live fabric check.</p>
        <a
          className="inline-flex mt-6 px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-sm"
          href={wa('Namaste Aanamika! I would like assistance choosing a handloom piece.')}
          target="_blank" rel="noreferrer"
        >
          Chat on WhatsApp
        </a>
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-6 text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Aanamika. All rights reserved.
      </footer>
    </div>
  );
}
