import React, { useEffect, useMemo, useState } from 'react';
import { LuTruck as Truck, LuBanknote as Cash, LuRotateCcw as Return, LuShieldCheck as Shield, LuTimer as Timer, LuCopy as Copy } from 'react-icons/lu';
import Hero from '../components/home/Hero.jsx';
import ProductCard from '../components/catalog/ProductCard.jsx';
import ProductRow from '../components/catalog/ProductRow.jsx';
import TextileArt from '../components/common/TextileArt.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { COLLECTIONS } from '../data/collections.js';
import { couponList } from '../../shared/pricing.js';
import { navigate } from '../hooks/useRoute.js';
import { slugOf } from '../utils/catalog.js';
import { buildWhatsAppUrl } from '../utils/whatsapp.js';

const TABS = [['best-sellers', 'Top Picks'], ['new-arrivals', 'New Arrivals'], ['deals', 'Hot Deals'], ['under-999', 'Under ₹999'], ['silk-mark', 'Silk Mark']];
const TILES = ['wedding', 'festive', 'summer', 'winter', 'gifting', 'under-499'];
const USPS = [[Truck, 'Free Delivery', 'On orders over ₹799'], [Cash, 'Cash on Delivery', 'Pay when it arrives'], [Return, '7-Day Exchange', 'Easy size & colour swaps'], [Shield, 'Silk Mark & Handloom', 'Authenticity guaranteed']];
const REVIEWS = [['Priya S., Kolkata', 'The Dhakai Jamdani was exactly like the video call. Light, soft and true to colour.'], ['Anita R., Pune', 'Ordered for a wedding, arrived in 4 days. The Banarasi zari work is beautiful.'], ['Meera D., Delhi', 'COD plus WhatsApp confirmation made me comfortable ordering for the first time.']];

function useCountdown() {
  const left = () => { const n = new Date(); const end = new Date(n); end.setHours(23, 59, 59, 999); return Math.max(0, Math.floor((end - n) / 1000)); };
  const [s, setS] = useState(left);
  useEffect(() => { const t = setInterval(() => setS(left()), 1000); return () => clearInterval(t); }, []);
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

export default function HomePage() {
  const { products } = useShop();
  const [tab, setTab] = useState(TABS[0][0]);
  const [limit, setLimit] = useState(12);
  const [copied, setCopied] = useState('');
  const clock = useCountdown();
  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], [products]);
  const pick = (key) => COLLECTIONS[key].pick(products);
  const tabbed = pick(tab).slice(0, 8);
  if (!products.length) return <main className="flex-1" />;

  return (
    <main className="flex-1">
      <Hero />
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {USPS.map(([Icon, title, sub]) => (
            <div key={title} className="bg-white rounded-xl border border-slate-200 p-3 flex items-center gap-3">
              <Icon className="w-6 h-6 text-blue-600 shrink-0" /><div><div className="text-xs font-extrabold">{title}</div><div className="text-[11px] text-slate-500">{sub}</div></div>
            </div>
          ))}
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <h2 className="text-base sm:text-lg font-extrabold mb-4">Shop by Category</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => {
              const first = products.find((p) => p.category === cat);
              return (
                <button key={cat} onClick={() => navigate(`/category/${slugOf(cat)}`)} className="shrink-0 w-28 text-center group">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-slate-200 group-hover:border-blue-500 transition"><TextileArt pattern={first.pattern} palette={first.palette} image={first.image} alt={cat} /></div>
                  <div className="text-[11px] font-bold mt-2 leading-tight">{cat}</div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3"><h2 className="text-base sm:text-lg font-extrabold">Coupons for You</h2><button onClick={() => navigate('/offers')} className="text-xs font-bold text-blue-600">All offers</button></div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {couponList().slice(0, 6).map((c) => (
              <div key={c.code} className="shrink-0 w-60 rounded-xl border border-dashed border-slate-300 p-3 bg-slate-50">
                <div className="text-lg font-extrabold text-emerald-700">{c.title}</div>
                <p className="text-[11px] text-slate-600 h-8">{c.desc}</p>
                <button onClick={() => { navigator.clipboard?.writeText(c.code).catch(() => {}); setCopied(c.code); }} className="mt-2 inline-flex items-center gap-1.5 px-2 py-1 rounded bg-white border border-blue-200 text-blue-700 text-xs font-extrabold"><Copy className="w-3 h-3" />{copied === c.code ? 'Copied!' : c.code}</button>
              </div>
            ))}
          </div>
        </section>

        <ProductRow title="Deals of the Day" subtitle="Biggest discounts, ending tonight" products={pick('deals')} to="/collection/deals" right={<span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-extrabold"><Timer className="w-3.5 h-3.5" />{clock}</span>} />

        <section className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {TILES.map((k) => (
            <button key={k} onClick={() => navigate(`/collection/${k}`)} className={`rounded-2xl bg-gradient-to-br ${COLLECTIONS[k].tone} text-white p-5 text-left min-h-[110px] hover:shadow-lg transition`}>
              <div className="text-sm sm:text-lg font-extrabold">{COLLECTIONS[k].title}</div><div className="text-[11px] sm:text-xs text-white/85 mt-1 line-clamp-2">{COLLECTIONS[k].sub}</div>
            </button>
          ))}
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div role="tablist" aria-label="Trending" className="flex gap-2 overflow-x-auto no-scrollbar mb-4">
            {TABS.map(([k, label]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border ${tab === k ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'}`}>{label}</button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{tabbed.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          <div className="text-center mt-5"><button onClick={() => navigate(`/collection/${tab}`)} className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold">View all</button></div>
        </section>

        {categories.slice(0, 6).map((cat) => (
          <ProductRow key={cat} title={cat} products={products.filter((p) => p.category === cat)} to={`/category/${slugOf(cat)}`} />
        ))}

        <section className="grid md:grid-cols-3 gap-3">
          {REVIEWS.map(([who, text]) => (
            <figure key={who} className="bg-white rounded-2xl border border-slate-200 p-4"><blockquote className="text-sm text-slate-700">“{text}”</blockquote><figcaption className="text-xs font-bold mt-3">{who} • Verified buyer</figcaption></figure>
          ))}
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <h2 className="text-base sm:text-lg font-extrabold mb-4">More to Love</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{products.slice(0, limit).map((p) => <ProductCard key={p.id} product={p} />)}</div>
          <div className="text-center mt-6">
            {limit < products.length ? <button onClick={() => setLimit((n) => n + 12)} className="px-8 py-3 rounded-xl border border-slate-300 font-bold text-sm hover:border-slate-900">Load more</button> : <button onClick={() => navigate('/shop')} className="px-8 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm">Browse with filters</button>}
          </div>
        </section>

        <a href={buildWhatsAppUrl('Namaste Aanamika! I would like help choosing a handloom piece.')} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-slate-950 font-extrabold text-sm py-4"><WhatsAppIcon monochrome className="w-5 h-5" /> Need help choosing? Chat with us on WhatsApp</a>
      </div>
    </main>
  );
}
