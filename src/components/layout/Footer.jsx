import React from 'react';
import { LuTruck as Truck, LuVideo as Video, LuAward as Award, LuArrowUp as ArrowUp } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import BrandLogo from '../common/BrandLogo.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { categoryCounts } from '../../utils/catalog.js';
import { useFilters } from '../../context/FilterContext.jsx';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';
import { useContent } from '../../context/ContentContext.jsx';
import { navigate } from '../../hooks/useRoute.js';

// Icon and colour for each of the four trust points, in order.
const TRUST_ICONS = [
  [null, ''],
  [Truck, 'bg-blue-600/20 text-blue-400'],
  [Video, 'bg-emerald-600/20 text-emerald-400'],
  [Award, 'bg-amber-500/20 text-amber-400']
];

// Internal links ('/shop') stay in the app; anything else opens in a new tab.
const linkProps = (link) => {
  if (link.startsWith('/')) return { onClick: (e) => { e.preventDefault(); navigate(link); } };
  if (link.startsWith('#') || link.startsWith('tel:') || link.startsWith('mailto:')) return {};
  return { target: '_blank', rel: 'noreferrer' };
};

export default function Footer() {
  const { products } = useShop();
  const { openModal, setWidget } = useUI();
  const { browse } = useFilters();
  const categories = categoryCounts(products);
  const { footer } = useContent().content;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-12">
      {/* Trust Value Strip */}
      <div className="border-b border-slate-800 bg-slate-900/70">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {footer.trust.map((item, i) => {
            const [Icon, tone] = TRUST_ICONS[i % TRUST_ICONS.length];
            return (
              <div key={item.title + i} className="flex items-start gap-3">
                {Icon ? (
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${tone}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                ) : (
                  <WhatsAppIcon className="w-8 h-8 shrink-0" />
                )}
                <div>
                  <div className="text-xs font-extrabold text-white">{item.title}</div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="btn-flat w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5 border-b border-slate-800 transition"
      >
        <ArrowUp className="w-3.5 h-3.5" />
        <span>{footer.backToTop}</span>
      </button>

      {/* Main 4-Column Footer */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="bg-white p-2.5 rounded-xl inline-block">
            <BrandLogo size="sm" showTagline={false} />
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {footer.about}
          </p>
          {footer.social.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {footer.social.map((s) => (
                <a key={s.label + s.link} href={s.link} {...linkProps(s.link)} className="px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-bold text-slate-300 hover:text-white hover:border-slate-500 transition">{s.label}</a>
              ))}
            </div>
          )}
          <a
            href={buildWhatsAppUrl(footer.chatMessage)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full sm:w-fit items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 text-xs font-extrabold transition"
          >
            <WhatsAppIcon monochrome className="w-4 h-4 shrink-0" />
            <span>{footer.chatLabel}</span>
          </a>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
            {footer.shopHeading}
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            {categories
              .filter(([c]) => c !== 'All')
              .map(([cat]) => (
                <li key={cat}>
                  <button onClick={() => browse({ category: cat })} className="hover:text-white transition">
                    {cat}
                  </button>
                </li>
              ))}
            <li>
              <button
                onClick={() => browse({ onlyBestSellers: true })}
                className="hover:text-white transition"
              >
                {footer.bestSellersLabel}
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
            {footer.careHeading}
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <button onClick={() => openModal('track')} className="hover:text-white transition">
                {footer.trackLabel}
              </button>
            </li>
            <li>
              <button onClick={() => setWidget('chat')} className="hover:text-white transition">
                {footer.faqLabel}
              </button>
            </li>
            <li>
              <button onClick={() => openModal('pincode')} className="hover:text-white transition">
                {footer.pincodeLabel}
              </button>
            </li>
            {footer.links.map((l) => (
              <li key={l.label + l.link}>
                <a href={l.link} {...linkProps(l.link)} className="hover:text-white transition">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
            {footer.policiesHeading}
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            {footer.policies.map((line) => <li key={line}>{line}</li>)}
            {footer.studioHours && <li className="pt-1 text-slate-300 font-medium">{footer.studioHours}</li>}
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-slate-800 py-4 px-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 pr-14 sm:pr-20">
          <span>© {new Date().getFullYear()} {footer.copyright}</span>
          <span className="text-slate-400 font-medium">
            {footer.bottomTagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
