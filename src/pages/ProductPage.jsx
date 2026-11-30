import { Link, useParams } from 'react-router-dom';
import { fetchProducts, fetchProductBySlug } from '../services/productService.js';
import { useAsync } from '../hooks/useAsync.js';
import { getCategory } from '../data/categories.js';
import { formatPrice, AVAILABILITY } from '../utils/format.js';
import WovenBorder from '../components/common/WovenBorder.jsx';
import WhatsAppButton from '../components/common/WhatsAppButton.jsx';
import NoCodNotice from '../components/common/NoCodNotice.jsx';
import ProductGrid from '../components/catalog/ProductGrid.jsx';
import { Loading, ErrorMsg } from '../components/common/Stateful.jsx';

export default function ProductPage() {
  const { slug } = useParams();
  const { data: product, loading, error } = useAsync(() => fetchProductBySlug(slug), [slug]);
  const { data: all } = useAsync(fetchProducts);

  if (loading) return <Loading />;
  if (error) return <ErrorMsg error={error} />;
  if (!product) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-4xl text-wine-700">We couldn’t find this piece</h1>
        <Link to="/shop" className="btn btn-wine mt-6">Back to the collection</Link>
      </div>
    );
  }

  const cat = getCategory(product.category);
  const av = AVAILABILITY[product.availability];
  const related = (all ?? []).filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  const specs = [
    ['Weave', product.weave], ['Motif', product.motif], ['Size', product.length],
    ['Weight', product.weight], ['Product code', product.id],
  ];

  return (
    <div className="pb-24 lg:pb-0">
      <div className="container-x py-8">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/65">
          <Link to="/" className="hover:underline">Home</Link> / <Link to={`/shop?cat=${cat.id}`} className="hover:underline">{cat.name}</Link>
        </nav>

        <div className="mt-4 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="loom border border-ivory-300 bg-ivory-100">
              <WovenBorder height={16} className={cat.accent === 'wine' ? 'text-wine-700' : 'text-gold-500'} />
              <div className="px-6 py-10 sm:px-10">
                <p className="text-ink/65">{cat.name} · {product.garment}</p>
                <h1 className="mt-2 text-4xl font-semibold text-wine-800 sm:text-5xl">{product.name}</h1>
                <p lang="bn" className="mt-1 text-xl text-gold-600">{product.nameBn}</p>
                <p className="mt-6 max-w-prose font-display text-xl leading-relaxed text-ink/90">{product.description}</p>
              </div>
              <WovenBorder height={16} className={cat.accent === 'wine' ? 'text-wine-700' : 'text-gold-500'} />
            </div>

            <h2 className="mt-10 text-2xl font-semibold text-wine-800">Details</h2>
            <dl className="mt-3 divide-y divide-ivory-300 border-y border-ivory-300">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-4 py-2.5"><dt className="text-ink/65">{k}</dt><dd className="col-span-2">{v}</dd></div>
              ))}
            </dl>
            <h2 className="mt-8 text-2xl font-semibold text-wine-800">Care</h2>
            <p className="mt-2 max-w-prose text-ink/85">{product.care}</p>
            <p className="mt-3 max-w-prose text-ink/70">{product.weaveNote}</p>
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-5 border border-ivory-300 bg-ivory-50 p-6 lg:sticky lg:top-32">
              <p className="font-display text-5xl font-semibold">{formatPrice(product.price)}</p>
              <p className={`font-medium ${av.tone}`}>{av.label} <span lang="bn" className="font-normal">· {av.labelBn}</span> <span className="font-normal text-ink/70">— {product.weaveTime}</span></p>
              <div>
                <p className="mb-2 text-ink/70">Colours</p>
                <ul className="flex flex-wrap gap-3">
                  {product.colors.map((c) => (
                    <li key={c.name} className="flex items-center gap-2">
                      <span className="h-6 w-6 rounded-full border border-ink/20" style={{ background: c.hex }} aria-hidden="true" />{c.name}
                    </li>
                  ))}
                </ul>
              </div>
              <WhatsAppButton product={product} size="lg" full />
              <NoCodNotice />
              <p className="text-sm text-ink/65">Colour shades can look different on screen. Ask us for a photo or video of the piece on WhatsApp before you pay.</p>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-3xl font-semibold text-wine-800">More from {cat.name}</h2>
            <div className="mt-5"><ProductGrid products={related} /></div>
          </section>
        )}
      </div>

      {/* Mobile: order bar stays reachable while reading */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-ivory-300 bg-ivory-50 p-3 lg:hidden">
        <WhatsAppButton product={product} full />
        <p className="mt-1 text-center text-xs text-ink/65">No COD · <span lang="bn">ক্যাশ অন ডেলিভারি নেই</span></p>
      </div>
    </div>
  );
}
