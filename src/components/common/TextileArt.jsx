import React, { useId } from 'react';

export default function TextileArt({ pattern = 'banarasi', palette = ['#1E293B', '#3B82F6', '#E2E8F0'], angle = 0, image, alt = '' }) {
  const [c1, c2, c3] = palette;
  const uid = useId().replace(/:/g, '');
  const transforms = [
    'scale(1) rotate(0deg)',
    'scale(1.18) translate(-4%, -3%)',
    'scale(1.35) translate(5%, 4%)',
    'scale(1.08) rotate(-2deg)'
  ];
  if (image) {
    return (
      <div className="w-full h-full overflow-hidden bg-slate-100">
        <img src={image} alt={alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-500" style={{ transform: transforms[angle % transforms.length] }} />
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-hidden bg-slate-100 flex items-center justify-center">
      <svg
        viewBox="0 0 400 460"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full object-cover transition-transform duration-500"
        style={{ transform: transforms[angle % transforms.length] }}
      >
        <defs>
          <linearGradient id={`bg-${pattern}-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="55%" stopColor={c2} />
            <stop offset="100%" stopColor={c1} />
          </linearGradient>
          <pattern id={`weave-${pattern}-${uid}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <rect width="28" height="28" fill="none" />
            <path d="M14 2 L26 14 L14 26 L2 14 Z" fill="none" stroke={c3} strokeOpacity="0.32" strokeWidth="1.2" />
            <circle cx="14" cy="14" r="3" fill={c3} fillOpacity="0.45" />
            <path d="M0 0 L28 28 M28 0 L0 28" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="400" height="460" fill={`url(#bg-${pattern}-${uid})`} />
        <rect width="400" height="460" fill={`url(#weave-${pattern}-${uid})`} />
        {/* Zari / Pallu Border */}
        <rect x="0" y="345" width="400" height="115" fill="#0F172A" fillOpacity="0.28" />
        <line x1="0" y1="345" x2="400" y2="345" stroke={c3} strokeWidth="3" strokeDasharray="8 4" />
        <line x1="0" y1="355" x2="400" y2="355" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.5" />
        {/* Center Medallion Motif */}
        <g transform="translate(200, 185)">
          <circle r="76" fill="none" stroke={c3} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle r="54" fill="#FFFFFF" fillOpacity="0.08" stroke={c3} strokeWidth="2" />
          <path
            d="M0 -38 C16 -16, 38 -16, 38 0 C38 16, 16 16, 0 38 C-16 16, -38 16, -38 0 C-38 -16, -16 -16, 0 -38 Z"
            fill={c3}
            fillOpacity="0.32"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <circle r="10" fill="#FFFFFF" fillOpacity="0.85" />
        </g>
        {/* Subtle Drape Fold Highlights */}
        <path d="M70 0 Q115 230 60 460" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="18" fill="none" />
        <path d="M295 0 Q255 230 315 460" stroke="#000000" strokeOpacity="0.16" strokeWidth="22" fill="none" />
      </svg>
    </div>
  );
}
