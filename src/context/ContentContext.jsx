import React, { createContext, Fragment, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { THEMES } from '../../shared/themes.js';
import { DEFAULT_CONTENT } from '../../shared/content.js';
import { rulesFrom } from '../../shared/pricing.js';
import { normalizeContent } from '../../shared/content-schema.js';
import { setSavedWhatsApp, whatsappNumber } from '../config/index.js';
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

  // A changed WhatsApp number re-draws the page once, so every link picks it up.
  return (
    <ContentContext.Provider value={{ content, rules }}>
      <Fragment key={whatsappNumber()}>{children}</Fragment>
    </ContentContext.Provider>
  );
}
