import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products, onReset }) {
  if (!products.length) {
    return (
      <div className="border border-dashed border-ivory-300 py-16 text-center">
        <p className="text-xl">No pieces match these filters.</p>
        {onReset && <button onClick={onReset} className="btn btn-outline mt-4">Clear all filters</button>}
      </div>
    );
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
