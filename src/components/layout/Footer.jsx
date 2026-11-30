import { Link } from 'react-router-dom';
import { SITE } from '../../config/site.js';
import { CATEGORIES } from '../../data/categories.js';
import WovenBorder from '../common/WovenBorder.jsx';
import WhatsAppButton from '../common/WhatsAppButton.jsx';

export default function Footer() {
  return (
    <footer className="mt-20 bg-wine-900 text-ivory-100">
      <WovenBorder height={14} className="text-gold-500" />
      <div className="container-x grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-bold">{SITE.name} <span lang="bn" className="text-gold-300">{SITE.nameBn}</span></p>
          <p className="mt-3 max-w-xs text-ivory-200/90">{SITE.taglineEn}.</p>
          <p lang="bn" className="text-ivory-200/90">{SITE.taglineBn}।</p>
        </div>
        <div>
          <h2 className="text-xl text-gold-300">Collections</h2>
          <ul className="mt-3 space-y-2">
            {CATEGORIES.map((c) => (
              <li key={c.id}><Link className="hover:text-gold-300" to={`/shop?cat=${c.id}`}>{c.name} <span lang="bn" className="opacity-80">· {c.nameBn}</span></Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl text-gold-300">Ordering</h2>
          <p className="mt-3">All orders are placed on WhatsApp.</p>
          <p className="mt-1 font-medium">{SITE.noCod.en}</p>
          <div className="mt-4"><WhatsAppButton /></div>
        </div>
      </div>
      <p className="border-t border-ivory-100/15 py-4 text-center text-sm text-ivory-200/70">© {new Date().getFullYear()} Aanamika অনামিকা. Handloom from Bengal.</p>
    </footer>
  );
}
