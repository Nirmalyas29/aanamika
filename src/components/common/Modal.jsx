import React, { useEffect } from 'react';
import { LuX as X } from 'react-icons/lu';

export default function Modal({ title, onClose, className = 'max-w-md', children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] bg-slate-950/60 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal="true" aria-label={title} className={`bg-white rounded-2xl w-full max-h-[90vh] overflow-auto p-5 space-y-4 shadow-2xl ${className}`}>
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-slate-900">{title}</h3>
          <button onClick={onClose} aria-label="Close">
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
