import React from 'react';
import { LuTruck as Truck, LuVideo as Video, LuAward as Award, LuArrowUp as ArrowUp } from 'react-icons/lu';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import BrandLogo from '../common/BrandLogo.jsx';
import { useShop } from '../../context/ShopContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { categoryCounts } from '../../utils/catalog.js';
import { useFilters } from '../../context/FilterContext.jsx';
import { buildWhatsAppUrl } from '../../utils/whatsapp.js';

export default function Footer() {
  const { products } = useShop();
  const { openModal, setWidget } = useUI();
  const { browse } = useFilters();
  const categories = categoryCounts(products);

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-12">
      {/* Trust Value Strip */}
      <div className="border-b border-slate-800 bg-slate-900/70">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-start gap-3">
            <WhatsAppIcon className="w-8 h-8 shrink-0" />
            <div>
              <div className="text-xs font-extrabold text-white">100% WhatsApp Verified Ordering</div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                No payment gateway friction. Confirm directly with our Kolkata studio team.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-white">Cash on Delivery Across India</div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                26,000+ serviceable pincodes with doorstep inspection &amp; tracking.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Video className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-white">Live Daylight Fabric Video</div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Preview weave texture, pallu &amp; border on WhatsApp video before shipping.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-white">Silk Mark &amp; Artisan Direct</div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Certified pure Kataan, Tussar, Jamdani &amp; Nakshi Kantha clusters.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 flex items-center justify-center gap-1.5 border-b border-slate-800 transition"
      >
        <ArrowUp className="w-3.5 h-3.5" />
        <span>Back to Top</span>
      </button>

      {/* Main 4-Column Footer */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="bg-white p-2.5 rounded-xl inline-block">
            <BrandLogo size="sm" showTagline={false} />
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Aanamika connects discerning wardrobes directly with master handloom weavers across Varanasi, Shantipur, Santiniketan, and Chanderi—backed by personal WhatsApp concierge care.
          </p>
          <a
            href={buildWhatsAppUrl('Namaste Aanamika! I visited your online store and have an enquiry.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 text-xs font-extrabold transition"
          >
            <WhatsAppIcon monochrome className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
            Shop Collections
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
                Current Best Sellers
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
            Customer Care &amp; Orders
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <button onClick={() => openModal('track')} className="hover:text-white transition">
                Track My WhatsApp Order ID
              </button>
            </li>
            <li>
              <button onClick={() => setWidget('faq')} className="hover:text-white transition">
                Open FAQ Help Assistant
              </button>
            </li>
            <li>
              <button onClick={() => openModal('pincode')} className="hover:text-white transition">
                Check Pincode COD Eligibility
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
            Boutique Studio &amp; Policies
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>7-Day Hassle-Free Exchange &amp; Return</li>
            <li>Silk Mark &amp; Handloom Authenticity Guarantee</li>
            <li>Wholesale &amp; Boutique Reseller Desk (Up to 18% Off)</li>
            <li className="pt-1 text-slate-300 font-medium">
              Studio Hours: Mon–Sun, 10:00 AM – 9:00 PM IST
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-slate-800 py-4 px-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Aanamika Handloom &amp; Handcraft. All rights reserved.</span>
          <span className="text-slate-400 font-medium">
            Zero Payment Gateway • WhatsApp Direct Checkout • Cash on Delivery Available
          </span>
        </div>
      </div>
    </footer>
  );
}
