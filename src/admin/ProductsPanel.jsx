import React, { useState } from 'react';
import { adminApi } from './adminApi.js';
import { useAdminList } from './useAdminList.js';
import ProductForm from './ProductForm.jsx';
import TextileArt from '../components/common/TextileArt.jsx';
import { formatINR } from '../utils/format.js';
import { button, card, danger, primary } from './ui.js';

export default function ProductsPanel({ database, onExpired }) {
  const { items, error, run } = useAdminList(adminApi.products, 'products', onExpired);
  const [editing, setEditing] = useState(null); // {} means a new product

  if (editing) {
    return (
      <ProductForm
        product={editing}
        categories={[...new Set(items.map((p) => p.category))]}
        error={error}
        onCancel={() => setEditing(null)}
        onSave={async (product) => {
          if (await run(() => adminApi.saveProduct(product))) setEditing(null);
        }}
      />
    );
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="font-bold">Products {items && `(${items.length})`}</h2>
        {database && items && <button onClick={() => setEditing({})} className={primary}>Add product</button>}
      </div>
      {error && <p role="alert" className="text-sm font-bold text-rose-600">{error}</p>}
      {items?.map((p) => (
        <article key={p.id} className={`${card} flex flex-wrap items-center gap-3`}>
          <div className="w-12 h-14 rounded-lg overflow-hidden shrink-0">
            <TextileArt pattern={p.pattern} palette={p.palette} image={p.image} />
          </div>
          <div className="flex-1 min-w-40">
            <div className="text-sm font-bold">{p.title}</div>
            <div className="text-xs text-slate-500">{p.sku} • {p.category} • {formatINR(p.price)}</div>
          </div>
          {database && (
            <div className="flex gap-2">
              <button onClick={() => setEditing(p)} className={button}>Edit</button>
              <button
                onClick={() => window.confirm(`Delete "${p.title}"?`) && run(() => adminApi.deleteProduct(p.id))}
                className={danger}
              >
                Delete
              </button>
            </div>
          )}
        </article>
      ))}
    </>
  );
}
