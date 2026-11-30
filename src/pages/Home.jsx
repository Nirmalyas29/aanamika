import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero.jsx';
import OrderSteps from '../components/home/OrderSteps.jsx';
import ProductGrid from '../components/catalog/ProductGrid.jsx';
import { Loading, ErrorMsg } from '../components/common/Stateful.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { fetchProducts } from '../services/productService.js';

export default function Home() {
  const { data, loading, error } = useAsync(fetchProducts);
  const featured = (data ?? []).filter((p) => p.availability !== 'sold-out').sort((a, b) => a.featured - b.featured).slice(0, 6);
  return (
    <>
      <Hero />
      <section className="container-x mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-4xl font-semibold text-wine-800">Selected pieces</h2>
            <p lang="bn" className="text-gold-600">বাছাই করা সংগ্রহ</p>
          </div>
          <Link to="/shop" className="text-wine-700 underline underline-offset-4">See all pieces</Link>
        </div>
        <div className="mt-6">
          {loading ? <Loading /> : error ? <ErrorMsg error={error} /> : <ProductGrid products={featured} />}
        </div>
      </section>
      <OrderSteps />
    </>
  );
}
