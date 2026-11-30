import { Link } from 'react-router-dom';
import { SITE } from '../../config/site.js';
import { CATEGORIES } from '../../data/categories.js';
import WovenBorder from '../common/WovenBorder.jsx';

export default function Hero() {
  return (
    <section className="loom">
      <div className="container-x grid gap-10 pb-10 pt-12 md:pt-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h1 className="text-[4.25rem] font-bold leading-[0.95] text-wine-700 sm:text-8xl">{SITE.name}</h1>
          <p lang="bn" className="mt-1 text-5xl text-gold-600 sm:text-6xl">{SITE.nameBn}</p>
          <p className="mt-6 max-w-lg font-display text-2xl italic text-ink/85">{SITE.taglineEn}.</p>
          <p lang="bn" className="mt-1 text-lg text-ink/75">{SITE.taglineBn}।</p>
          <p className="mt-5 max-w-lg text-lg text-ink/80">
            Jamdani sarees, dupattas, stoles and fabric from Bengal’s looms. Pick a piece, message us on WhatsApp, and we’ll take it from there.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/shop" className="btn btn-wine">Browse the collection</Link>
            <a href="#weaves" className="btn btn-outline">The two weaves</a>
          </div>
        </div>
        <aside id="weaves" className="space-y-3 lg:col-span-5" aria-label="Our two weaves">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id} to={`/shop?cat=${c.id}`}
              className="group block border border-gold-500/60 bg-ivory-50/90 p-5 transition-colors hover:border-wine-700"
            >
              <h2 className="text-2xl font-semibold text-wine-800 group-hover:underline">{c.name}</h2>
              <p lang="bn" className="text-gold-600">{c.nameBn}</p>
              <p className="mt-2 text-ink/80">{c.blurb}</p>
            </Link>
          ))}
        </aside>
      </div>
      <WovenBorder height={22} animate className="text-wine-700" />
    </section>
  );
}
