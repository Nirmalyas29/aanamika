import React, { useState } from 'react';
import { button, card, input, primary } from './ui.js';
import ImagePicker from './ImagePicker.jsx';
import { isDataImage } from '../../shared/image-data.js';

const lines = (value) => value.split('\n').map((v) => v.trim()).filter(Boolean);

const toForm = (p) => ({
  title: p.title ?? '', sku: p.sku ?? '', category: p.category ?? '', fabric: p.fabric ?? '', weave: p.weave ?? '',
  price: p.price ?? '', mrp: p.mrp ?? '', image: p.image ?? '', description: p.description ?? '',
  colors: (p.colors ?? []).join('\n'),
  sizes: (p.sizes ?? []).join('\n'),
  highlights: (p.highlights ?? []).join('\n'),
  specs: Object.entries(p.specs ?? {}).map(([k, v]) => `${k}: ${v}`).join('\n'),
  bestSellerRank: p.bestSellerRank ?? '',
  isBestSeller: p.isBestSeller ?? false,
  silkMark: p.silkMark ?? false
});

const TEXT_FIELDS = [
  ['title', 'Title'], ['sku', 'SKU'], ['category', 'Category'], ['fabric', 'Fabric'], ['weave', 'Weave'],
  ['price', 'Selling price (₹)', 'number'], ['mrp', 'MRP (₹)', 'number'],
  ['bestSellerRank', 'Badge text (optional)']
];
const AREAS = [
  ['description', 'Description'], ['colors', 'Colours (one per line)'], ['sizes', 'Sizes (one per line)'],
  ['highlights', 'Highlights (one per line)'], ['specs', 'Specifications (one per line, "Origin: Varanasi")']
];

export default function ProductForm({ product, categories, error, onSave, onCancel }) {
  const [form, setForm] = useState(() => toForm(product));
  const [busy, setBusy] = useState(false);
  const bind = (key) => ({ id: key, value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    await onSave({
      ...product,
      ...form,
      price: Number(form.price),
      mrp: Number(form.mrp),
      colors: lines(form.colors),
      sizes: lines(form.sizes),
      highlights: lines(form.highlights),
      specs: Object.fromEntries(
        lines(form.specs)
          .filter((l) => l.includes(':'))
          .map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()])
      )
    });
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className={`${card} space-y-3`}>
      <h2 className="font-bold">{product.id ? 'Edit product' : 'New product'}</h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {TEXT_FIELDS.map(([key, label, type = 'text']) => (
          <label key={key} className="text-xs font-bold text-slate-700 space-y-1">
            <span>{label}</span>
            <input
              type={type}
              min={type === 'number' ? 1 : undefined}
              required={key !== 'bestSellerRank'}
              list={key === 'category' ? 'categories' : undefined}
              className={input}
              {...bind(key)}
            />
          </label>
        ))}
      </div>
      <div className="text-xs font-bold text-slate-700 space-y-1">
        <span>Product photo (JPG/PNG is converted to a small WebP)</span>
        <ImagePicker value={form.image} onChange={(image) => setForm({ ...form, image })} />
        <input
          type="text"
          placeholder={isDataImage(form.image) ? 'Uploaded picture' : 'or paste a link: https://… or /photo.webp'}
          value={isDataImage(form.image) ? '' : form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className={input}
        />
      </div>
      <datalist id="categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
      {AREAS.map(([key, label]) => (
        <label key={key} className="block text-xs font-bold text-slate-700 space-y-1">
          <span>{label}</span>
          <textarea rows={3} required={key === 'colors' || key === 'sizes'} className={input} {...bind(key)} />
        </label>
      ))}
      {[['isBestSeller', 'Best seller (shown in the top banner)'], ['silkMark', 'Silk Mark certified']].map(([key, label]) => (
        <label key={key} className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} />
          {label}
        </label>
      ))}
      {error && <p role="alert" className="text-sm font-bold text-rose-600">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" disabled={busy} className={primary}>{busy ? 'Saving…' : 'Save product'}</button>
        <button type="button" onClick={onCancel} className={button}>Cancel</button>
      </div>
    </form>
  );
}
