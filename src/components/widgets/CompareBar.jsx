import React from 'react';
import { LuX as X, LuScale as Scale } from 'react-icons/lu';
import { useShop } from '../../context/ShopContext.jsx';
import { useUI } from '../../context/UIContext.jsx';

export default function CompareBar() {
  const { compareIds, setCompareIds } = useShop();
  const { openModal } = useUI();
  if (!compareIds.length) return null;
  return (
    <div className="fixed bottom-20 left-4 z-40 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-3 text-xs">
      <Scale className="w-4 h-4 text-blue-400" />
      <span className="font-bold">{compareIds.length} Selected to Compare</span>
      <button
        onClick={() => openModal('compare')}
        className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold"
      >
        Compare Now
      </button>
      <button onClick={() => setCompareIds([])} className="text-slate-400 hover:text-white">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
