import React from 'react';
import { useContent } from '../../context/ContentContext.jsx';
import { navigate } from '../../hooks/useRoute.js';

/** Optional thin bar above the site, written in admin > Site content > Announcement bar. */
export default function Announcement() {
  const { announcement } = useContent().content;
  if (!announcement.text) return null;
  const { link, linkLabel } = announcement;
  const internal = link.startsWith('/') || link.startsWith('#');
  return (
    <div role="region" aria-label="Announcement" className="bg-blue-50 text-blue-900 border-b border-blue-100 text-xs font-semibold text-center px-4 py-2">
      <span>{announcement.text}</span>
      {link && (
        <a
          href={link}
          onClick={internal && link.startsWith('/') ? (e) => { e.preventDefault(); navigate(link); } : undefined}
          target={internal ? undefined : '_blank'}
          rel="noreferrer"
          className="ml-2 underline underline-offset-2"
        >
          {linkLabel || 'Learn more'}
        </a>
      )}
    </div>
  );
}
