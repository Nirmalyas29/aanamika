import React, { Fragment, useEffect, useMemo, useState } from 'react';
import { LuTruck as Truck, LuQrCode as Cash, LuRotateCcw as Return, LuShieldCheck as Shield, LuTimer as Timer, LuCopy as Copy } from 'react-icons/lu';
import Hero from '../components/home/Hero.jsx';
import ProductCard from '../components/catalog/ProductCard.jsx';
import ProductRow from '../components/catalog/ProductRow.jsx';
import TextileArt from '../components/common/TextileArt.jsx';
import WhatsAppIcon from '../components/common/WhatsAppIcon.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { COLLECTIONS, collectionText, collectionTone } from '../data/collections.js';
import { BANNER_TONES } from '../data/tones.js';
import { useContent } from '../context/ContentContext.jsx';
import { couponList } from '../../shared/pricing.js';
import { navigate } from '../hooks/useRoute.js';
import { slugOf } from '../utils/catalog.js';
import { buildWhatsAppUrl } from '../utils/whatsapp.js';

const USP_ICONS = [Truck, Cash, Return, Shield];

function useCountdown() {
  const left = () => { const n = new Date(); const end = new Date(n); end.setHours(23, 59, 59, 999); return Math.max(0, Math.floor((end - n) / 1000)); };
  const [s, setS] = useState(left);
  useEffect(() => { const t = setInterval(() => setS(left()), 1000); return () => clearInterval(t); }, []);
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

export default function HomePage() {
  const { products } = useShop();
  const { content, rules } = useContent();
  const { home, layout } = content;
  const TABS = layout.tabs.filter((t) => COLLECTIONS[t.collection]);
  const [chosen, setTab] = useState('');
  const tab = TABS.some((t) => t.collection === chosen) ? chosen : TABS[0]?.collection;
  const [extra, setLimit] = useState(0);
  const limit = layout.moreStart + extra;
  const [copied, setCopied] = useState('');
  const clock = useCountdown();
  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], [products]);
  const pick = (key) => COLLECTIONS[key].pick(products);
  const tabbed = tab ? pick(tab).slice(0, layout.tabProducts) : [];
  if (!products.length) return <main className="flex-1" />;

  const SECTIONS = {
    banners: () => (
      <>
        {home.banners.map((b) => (
          <section
            key={b.title}
            style={b.image ? { backgroundImage: `linear-gradient(90deg, rgba(15,23,42,.75), rgba(15,23,42,.2)), url(${b.image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
            className={`rounded-2xl text-white p-6 sm:p-8 ${b.image ? '' : `bg-gradient-to-r ${BANNER_TONES[b.tone] ?? BANNER_TONES.blue}`}`}
          >
            <h2 className="text-xl sm:text-3xl font-extrabold">{b.title}</h2>
            {b.text && <p className="text-sm mt-2 max-w-2xl text-white/90">{b.text}</p>}
            {b.buttonLabel && b.link && (
              <a
                href={b.link}
                onClick={b.link.startsWith('/') ? (e) => { e.preventDefault(); navigate(b.link); } : undefined}
                target={b.link.startsWith('/') || b.link.startsWith('#') ? undefined : '_blank'}
                rel="noreferrer"
                className="inline-block mt-4 px-5 py-2.5 rounded-xl bg-white text-slate-900 text-xs font-extrabold"
              >
                {b.buttonLabel}
              </a>
            )}
          </section>
        ))}

      </>
    ),
    usps: () => (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {home.usps.map(({ title, sub }, i) => {
            const Icon = USP_ICONS[i % USP_ICONS.length];
            return (
            <div key={title + i} className="bg-white rounded-xl border border-slate-200 p-3 flex items-center gap-3">
              <Icon className="w-6 h-6 text-blue-600 shrink-0" /><div><div className="text-xs font-extrabold">{title}</div><div className="text-[11px] text-slate-500">{sub}</div></div>
            </div>
            );
          })}
        </section>
    ),
    categories: () => (
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <h2 className="text-base sm:text-lg font-extrabold mb-4">{home.categoriesTitle}</h2>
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
    ),
    coupons: () => (
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3"><h2 className="text-base sm:text-lg font-extrabold">{home.couponsTitle}</h2><button onClick={() => navigate('/offers')} className="text-xs font-bold text-blue-600">{home.couponsLink}</button></div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {couponList(rules).slice(0, layout.couponCount).map((c) => (
              <div key={c.code} className="shrink-0 w-60 rounded-xl border border-dashed border-slate-300 p-3 bg-slate-50">
                <div className="text-lg font-extrabold text-emerald-700">{c.title}</div>
                <p className="text-[11px] text-slate-600 h-8">{c.desc}</p>
                <button onClick={() => { navigator.clipboard?.writeText(c.code).catch(() => {}); setCopied(c.code); }} className="mt-2 inline-flex items-center gap-1.5 px-2 py-1 rounded bg-white border border-blue-200 text-blue-700 text-xs font-extrabold"><Copy className="w-3 h-3" />{copied === c.code ? home.copiedLabel : c.code}</button>
              </div>
            ))}
          </div>
        </section>
    ),
    deals: () => (
        <ProductRow title={home.dealsTitle} subtitle={home.dealsSubtitle} products={pick('deals')} to="/collection/deals" right={<span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-extrabold"><Timer className="w-3.5 h-3.5" />{clock}</span>} />
    ),
    tiles: () => (
        <section className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {layout.tiles.map(({ collection: k }, i) => COLLECTIONS[k] && (
            <button key={k + i} onClick={() => navigate(`/collection/${k}`)} className={`rounded-2xl bg-gradient-to-br ${collectionTone(content, k)} text-white p-5 text-left min-h-[110px] hover:shadow-lg transition`}>
              <div className="text-sm sm:text-lg font-extrabold">{collectionText(content, k).title}</div><div className="text-[11px] sm:text-xs text-white/85 mt-1 line-clamp-2">{collectionText(content, k).sub}</div>
            </button>
          ))}
        </section>
    ),
    tabs: () => TABS.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div role="tablist" aria-label={home.dealsTitle} className="flex gap-2 overflow-x-auto no-scrollbar mb-4">
            {TABS.map(({ collection: k, label }) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border ${tab === k ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'}`}>{label}</button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{tabbed.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          <div className="text-center mt-5"><button onClick={() => navigate(`/collection/${tab}`)} className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold">{home.viewAllLabel}</button></div>
        </section>
    ),
    categoryRows: () => (
      <>
        {categories.slice(0, layout.categoryRows).map((cat) => (
          <ProductRow key={cat} title={cat} products={products.filter((p) => p.category === cat)} to={`/category/${slugOf(cat)}`} />
        ))}

      </>
    ),
    reviews: () => (
        <section className="grid md:grid-cols-3 gap-3">
          {home.reviews.map(({ who, text }) => (
            <figure key={who + text} className="bg-white rounded-2xl border border-slate-200 p-4"><blockquote className="text-sm text-slate-700">“{text}”</blockquote><figcaption className="text-xs font-bold mt-3">{who} • {home.reviewsTag}</figcaption></figure>
          ))}
        </section>
    ),
    more: () => (
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <h2 className="text-base sm:text-lg font-extrabold mb-4">{home.moreTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{products.slice(0, limit).map((p) => <ProductCard key={p.id} product={p} />)}</div>
          <div className="text-center mt-6">
            {limit < products.length ? <button onClick={() => setLimit((n) => n + layout.moreStep)} className="px-8 py-3 rounded-xl border border-slate-300 font-bold text-sm hover:border-slate-900">{home.loadMoreLabel}</button> : <button onClick={() => navigate('/shop')} className="px-8 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm">{home.browseLabel}</button>}
          </div>
        </section>
    ),
    help: () => (
        <a href={buildWhatsAppUrl(home.helpMessage)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-slate-950 font-extrabold text-sm py-4"><WhatsAppIcon monochrome className="w-5 h-5" /> {home.helpButton}</a>
    )
  };

  return (
    <main className="flex-1">
      {layout.showHero && <Hero />}
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {layout.sections.map(({ id, show }, i) => show && SECTIONS[id] && <Fragment key={id + i}>{SECTIONS[id]()}</Fragment>)}
      </div>
    </main>
  );
}
