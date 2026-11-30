import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext.jsx';

export default function BrandLogo({ size = 'md', showTagline = true }) {
  const { brand } = useContent().content;
  const [imgError, setImgError] = useState(false);
  const dims = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-14 w-14' : 'h-11 w-11';
  return (
    <div className="flex items-center gap-3 select-none">
      <div className={`${dims} rounded-xl overflow-hidden border border-slate-200 bg-[#FAF6F0] shadow-sm flex items-center justify-center shrink-0`}>
        {brand.logo && !imgError ? (
          <img
            src={brand.logo}
            alt={`${brand.name} logo`}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="font-extrabold text-slate-900 text-lg tracking-tight">{brand.name.slice(0, 1)}</span>
        )}
      </div>
      <div className="leading-tight">
        <div className="flex items-center gap-1.5">
          <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
            {brand.name}
          </span>
          {brand.badge && (
            <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
              {brand.badge}
            </span>
          )}
        </div>
        {showTagline && brand.tagline && (
          <p className="hidden sm:block text-[11px] font-medium text-slate-500">
            {brand.tagline}
          </p>
        )}
      </div>
    </div>
  );
}
