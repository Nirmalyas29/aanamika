import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { THEMES } from '../../shared/themes.js';
import { DEFAULT_CONTENT } from '../../shared/content.js';
import { rulesFrom } from '../../shared/pricing.js';
import { normalizeContent } from '../../shared/content-schema.js';
import { setSavedWhatsApp } from '../config/index.js';
import { api } from '../services/api.js';

const CACHE = 'aanamika:content';
const ContentContext = createContext({ content: DEFAULT_CONTENT, rules: rulesFrom(DEFAULT_CONTENT) });

/** { content, rules }: all editable text, and the coupon / delivery rules. */
export const useContent = () => useContext(ContentContext);

// The last content seen is kept in the browser, so returning visitors never flash the defaults.
function cached() {
  try {
    const saved = JSON.parse(localStorage.getItem(CACHE));
    if (saved?.brand && saved?.store && saved?.footer) return normalizeContent(saved);
  } catch {
    // no saved copy
  }
  return DEFAULT_CONTENT;
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(cached);

  useEffect(() => {
    api
      .getContent()
      .then((data) => {
        setContent(data.content);
        try {
          localStorage.setItem(CACHE, JSON.stringify(data.content));
        } catch {
          // storage full or blocked: not needed
        }
      })
      .catch(() => {}); // keep showing the cached or default content
  }, []);

  const rules = useMemo(() => rulesFrom(content), [content]);

  // The admin's colour choice swaps the whole blue ramp that buttons, links and banners use.
  useLayoutEffect(() => {
    const ramp = THEMES[content.theme?.palette] ?? THEMES.blue;
    const root = document.documentElement.style;
    for (const [shade, hex] of Object.entries(ramp)) root.setProperty(`--color-blue-${shade}`, hex);
  }, [content.theme?.palette]);

  // WhatsApp links are built while rendering, so set the number before the children draw.
  setSavedWhatsApp(content.contact.whatsapp);

  useEffect(() => {
    const { favicon } = content.brand;
    if (favicon) {
      let tag = document.querySelector('link[rel="icon"]');
      if (!tag) {
        tag = Object.assign(document.createElement('link'), { rel: 'icon' });
        document.head.appendChild(tag);
      }
      tag.removeAttribute('type');
      tag.href = favicon;
    }
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.seo.description);
  }, [content.brand.favicon, content.seo.description]);

  // Every WhatsApp link lives in a component that reads this context, so a changed number
  // re-renders them in place. (Re-keying the whole tree used to reset the cart and open menus.)
  const value = useMemo(() => ({ content, rules }), [content, rules]);
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
