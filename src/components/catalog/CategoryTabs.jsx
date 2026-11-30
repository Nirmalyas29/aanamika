import { CATEGORIES } from '../../data/categories.js';

export default function CategoryTabs({ value, onChange, counts }) {
  const tabs = [{ id: 'all', name: 'All Jamdani', nameBn: 'সব জামদানি' }, ...CATEGORIES];
  return (
    <div role="tablist" aria-label="Collections" className="flex gap-2 overflow-x-auto pb-1">
      {tabs.map((t) => {
        const on = value === t.id;
        return (
          <button
            key={t.id} role="tab" aria-selected={on} onClick={() => onChange(t.id)}
            className={`shrink-0 border px-4 py-2 text-left transition-colors ${
              on ? 'border-wine-700 bg-wine-700 text-ivory-50' : 'border-ivory-300 bg-ivory-50 hover:border-wine-700'
            }`}
          >
            <span className="block font-medium">{t.name} <span className="opacity-70">({counts[t.id] ?? 0})</span></span>
            <span lang="bn" className={`block text-sm ${on ? 'text-gold-300' : 'text-gold-600'}`}>{t.nameBn}</span>
          </button>
        );
      })}
    </div>
  );
}
