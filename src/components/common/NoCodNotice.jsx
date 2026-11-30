import { SITE } from '../../config/site.js';

export default function NoCodNotice({ compact = false }) {
  return (
    <div role="note" className={`border-l-4 border-wine-700 bg-ivory-100 ${compact ? 'px-3 py-2 text-sm' : 'px-4 py-3'}`}>
      <p className="font-medium text-wine-800">{SITE.noCod.en}</p>
      {!compact && <p lang="bn" className="mt-0.5 text-ink/80">{SITE.noCod.bn}</p>}
    </div>
  );
}
