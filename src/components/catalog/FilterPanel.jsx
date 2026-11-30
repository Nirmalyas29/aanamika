import { GARMENTS, PRICE_BUCKETS } from '../../data/categories.js';

const Group = ({ title, children }) => (
  <fieldset className="border-t border-ivory-300 pt-4">
    <legend className="mb-2 font-display text-xl font-semibold text-wine-800">{title}</legend>
    <div className="space-y-1.5">{children}</div>
  </fieldset>
);
const Radio = ({ name, checked, onChange, label }) => (
  <label className="flex cursor-pointer items-center gap-2">
    <input type="radio" name={name} checked={checked} onChange={onChange} className="accent-wine-700" />
    {label}
  </label>
);

export default function FilterPanel({ filters, set, clear, activeCount }) {
  return (
    <div className="space-y-5">
      <Group title="Garment">
        <Radio name="garment" label="All" checked={filters.garment === 'all'} onChange={() => set('garment', 'all')} />
        {GARMENTS.map((g) => <Radio key={g} name="garment" label={g} checked={filters.garment === g} onChange={() => set('garment', g)} />)}
      </Group>
      <Group title="Price">
        <Radio name="price" label="Any price" checked={filters.price === 'all'} onChange={() => set('price', 'all')} />
        {PRICE_BUCKETS.map((b) => <Radio key={b.id} name="price" label={b.label} checked={filters.price === b.id} onChange={() => set('price', b.id)} />)}
      </Group>
      <Group title="Availability">
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={filters.stock} onChange={(e) => set('stock', e.target.checked)} className="accent-wine-700" />
          Hide sold-out pieces
        </label>
      </Group>
      {activeCount > 0 && <button onClick={clear} className="text-wine-700 underline underline-offset-4">Clear {activeCount} filter{activeCount > 1 ? 's' : ''}</button>}
    </div>
  );
}
