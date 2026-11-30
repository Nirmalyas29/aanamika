import { SORTS } from '../../data/categories.js';

export default function SortSelect({ value, onChange }) {
  return (
    <label className="flex items-center gap-2 text-base">
      <span className="text-ink/70">Sort</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="field !w-auto">
        {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
      </select>
    </label>
  );
}
