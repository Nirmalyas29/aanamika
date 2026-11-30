import { Link } from 'react-router-dom';
import { getCategory } from '../../data/categories.js';
import { formatPrice, AVAILABILITY } from '../../utils/format.js';
import WovenBorder from '../common/WovenBorder.jsx';
import WhatsAppButton from '../common/WhatsAppButton.jsx';

export default function ProductCard({ product }) {
  const cat = getCategory(product.category);
  const av = AVAILABILITY[product.availability];
  return (
    <article className="flex flex-col border border-ivory-300 bg-ivory-50">
      <WovenBorder height={12} className={cat.accent === 'wine' ? 'text-wine-700' : 'text-gold-500'} />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-ink/65">{cat.name} · {product.garment}</p>
        <h3 className="mt-1 text-2xl font-semibold text-wine-800">
          <Link to={`/product/${product.slug}`} className="hover:underline">{product.name}</Link>
        </h3>
        <p lang="bn" className="text-gold-600">{product.nameBn}</p>

        <p className="mt-3 text-ink/80">Motif: {product.motif}</p>
        <ul className="mt-2 flex flex-wrap items-center gap-2" aria-label="Colours">
          {product.colors.map((c) => (
            <li key={c.name} className="flex items-center gap-1.5 text-sm text-ink/75">
              <span className="h-3.5 w-3.5 rounded-full border border-ink/20" style={{ background: c.hex }} aria-hidden="true" />
              {c.name}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-end justify-between">
          <p className="font-display text-3xl font-semibold text-ink">{formatPrice(product.price)}</p>
          <p className={`text-sm font-medium ${av.tone}`}>{av.label} <span lang="bn" className="font-normal">· {av.labelBn}</span></p>
        </div>
        <p className="mt-1 text-sm text-ink/65">{product.weaveTime}</p>

        <div className="mt-5 space-y-2 pt-1">
          <WhatsAppButton product={product} full />
          <Link to={`/product/${product.slug}`} className="block py-1 text-center text-wine-700 underline-offset-4 hover:underline">View details</Link>
        </div>
      </div>
      <p className="border-t border-ivory-200 px-5 py-2 text-xs text-ink/65">No COD · <span lang="bn">ক্যাশ অন ডেলিভারি নেই</span></p>
    </article>
  );
}
