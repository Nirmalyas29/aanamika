import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SITE } from '../../config/site.js';
import { CATEGORIES } from '../../data/categories.js';
import WovenBorder from '../common/WovenBorder.jsx';

const links = [
  { to: '/shop', label: 'All Jamdani', end: true },
  ...CATEGORIES.map((c) => ({ to: `/shop?cat=${c.id}`, label: c.name.replace('Handwoven ', '').replace('Bengal ', '') })),
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 bg-ivory-50/95 backdrop-blur">
      <div className="bg-wine-800 px-4 py-1.5 text-center text-sm text-ivory-100">
        <span className="font-medium">No Cash on Delivery</span>
        <span lang="bn" className="ml-2 opacity-90">ক্যাশ অন ডেলিভারি নেই</span>
        <span className="hidden sm:inline"> · Order on WhatsApp, pay in advance</span>
      </div>
      <div className="container-x flex items-center justify-between py-3">
        <Link to="/" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-display text-3xl font-bold text-wine-700">{SITE.name}</span>
          <span lang="bn" className="text-lg text-gold-600">{SITE.nameBn}</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-base text-ink/85 hover:text-wine-700">{l.label}</Link>
          ))}
          <Link to="/shop" className="btn btn-outline !py-1.5">Search</Link>
        </nav>
        <button
          className="rounded-sm border border-ivory-300 px-3 py-1.5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="container-x flex flex-col gap-1 pb-4 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="border-b border-ivory-200 py-3 text-lg">{l.label}</Link>
          ))}
          <Link to="/shop" onClick={() => setOpen(false)} className="py-3 text-lg text-wine-700">Search the collection</Link>
        </nav>
      )}
      <WovenBorder height={10} className="text-gold-500/70" />
    </header>
  );
}
